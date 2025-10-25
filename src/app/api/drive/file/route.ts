// src/app/api/drive/file/route.ts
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
  const forceFmt = (searchParams.get("format") || "").toLowerCase(); // e.g. "webp"
  const download = searchParams.get("download") === "1";
  if (!id) return new Response("Missing id", { status: 400 });

  try {
    const drive = await getDrive();
    const meta = await drive.files.get({
      fileId: id,
      fields: "mimeType,name,size",
      supportsAllDrives: true,
    });
    const mime = meta.data.mimeType || "application/octet-stream";
    const name = meta.data.name || "file";

    const token = await getAccessToken();
    const upstream = await fetch(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(id)}?alt=media`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    if (!upstream.ok) {
      return new Response("Upstream fetch failed", { status: upstream.status });
    }
    const buf = Buffer.from(await upstream.arrayBuffer());

    // Convert HEIC/HEIF or if the caller forces webp
    if (isHeic(mime) || forceFmt === "webp") {
      const out = await sharp(buf).rotate().webp({ quality: 88 }).toBuffer();
      return new Response(out, {
        status: 200,
        headers: {
          "Content-Type": "image/webp",
          "Content-Disposition": download ? `attachment; filename="${name}.webp"` : "inline",
          "Cache-Control": "public, max-age=3600, s-maxage=86400",
        },
      });
    }

    // Stream original for web-friendly formats
    if (isWebImage(mime)) {
      return new Response(buf, {
        status: 200,
        headers: {
          "Content-Type": mime,
          "Content-Disposition": download ? `attachment; filename="${name}"` : "inline",
          "Cache-Control": "public, max-age=3600, s-maxage=86400",
        },
      });
    }

    // Fallback: non-image → download
    return new Response(buf, {
      status: 200,
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Disposition": `attachment; filename="${name}"`,
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    });
  } catch (e: any) {
    return new Response(`file error: ${e?.message || "unknown"}`, { status: 500 });
  }
}