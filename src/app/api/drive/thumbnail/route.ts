// src/app/api/drive/thumbnail/route.ts
import { getDrive } from "@/lib/drive-server";
import sharp from "sharp";

export const runtime = "nodejs";

function isWebImage(mime = "") {
  return /^(image\/jpeg|image\/png|image\/webp|image\/gif)$/i.test(mime);
}
function isHeic(mime = "") {
  return /image\/hei(c|f)/i.test(mime);
}

async function getAccessToken(): Promise<string> {
  const drive: any = await getDrive();
  const auth = drive?.context?._options?.auth;
  const t = await auth.getAccessToken();
  return typeof t === "string" ? t : t?.token;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const wParam = searchParams.get("w") ?? searchParams.get("size");
  if (!id) return new Response("Missing id", { status: 400 });

  // Clamp width
  const width = Math.max(64, Math.min(2048, Number(wParam) || 480));

  try {
    const drive = await getDrive();
    // Look up mime so we know whether to transcode
    const meta = await drive.files.get({
      fileId: id,
      fields: "mimeType,name",
      supportsAllDrives: true,
    });
    const mime = meta.data.mimeType || "application/octet-stream";

    // Fetch original bytes using the service account token
    const token = await getAccessToken();
    const upstream = await fetch(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(id)}?alt=media`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    if (!upstream.ok) {
      return new Response("Upstream error", { status: upstream.status });
    }
    const buf = Buffer.from(await upstream.arrayBuffer());

    // Always produce a browser-friendly thumbnail (WEBP), rotate with EXIF
    const out = await sharp(buf)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();

    return new Response(out, {
      status: 200,
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control": "public, max-age=600, s-maxage=86400",
      },
    });
  } catch (e: any) {
    return new Response(`thumb error: ${e?.message || "unknown"}`, { status: 500 });
  }
}