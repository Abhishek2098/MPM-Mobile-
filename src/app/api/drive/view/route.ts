// src/app/api/drive/view/route.ts
import { getDrive } from "@/lib/drive-server";
import sharp from "sharp";

export const runtime = "nodejs";

// Which formats browsers can render directly in <img>
const WEB_FRIENDLY = /^(image\/jpeg|image\/png|image\/webp|image\/gif)$/i;
const IS_HEIC = /image\/hei(c|f)/i;

function isWebFriendly(mime = "") {
  return WEB_FRIENDLY.test(mime);
}
function isHeic(mime = "") {
  return IS_HEIC.test(mime);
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
  if (!id) return new Response("Missing id", { status: 400 });

  try {
    const drive = await getDrive();

    // 1) Look up mimeType + name first
    const meta = await drive.files.get({
      fileId: id,
      fields: "mimeType,name,size",
      supportsAllDrives: true,
    });
    const mime = meta.data.mimeType || "application/octet-stream";
    const name = meta.data.name || "file";

    // 2) Fetch original bytes from Drive
    const token = await getAccessToken();
    const upstream = await fetch(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(id)}?alt=media`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    if (!upstream.ok) {
      return new Response("Upstream fetch failed", { status: upstream.status });
    }
    const buf = Buffer.from(await upstream.arrayBuffer());

    // 3) Stream as-is for web-friendly formats
    if (isWebFriendly(mime)) {
      return new Response(buf, {
        status: 200,
        headers: {
          "Content-Type": mime,
          "Cache-Control": "public, max-age=3600, s-maxage=86400",
          "Content-Length": String(buf.length),
          // Inline display in browsers
          "Content-Disposition": `inline; filename="${name}"`,
        },
      });
    }

    // 4) HEIC/HEIF → WEBP (browser-friendly). If transcode fails, fall back to download.
    if (isHeic(mime)) {
      try {
        const out = await sharp(buf).rotate().webp({ quality: 88 }).toBuffer();
        return new Response(out, {
          status: 200,
          headers: {
            "Content-Type": "image/webp",
            "Cache-Control": "public, max-age=3600, s-maxage=86400",
            "Content-Length": String(out.length),
            "Content-Disposition": `inline; filename="${name.replace(/\.[^.]+$/, "")}.webp"`,
          },
        });
      } catch {
        // fall through to download response below
      }
    }

    // 5) Unknown formats → serve as attachment so <img> doesn’t break
    return new Response(buf, {
      status: 200,
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Disposition": `attachment; filename="${name}"`,
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
        "Content-Length": String(buf.length),
      },
    });
  } catch (e: any) {
    return new Response(`Error: ${e?.message || "view route error"}`, { status: 500 });
  }
}