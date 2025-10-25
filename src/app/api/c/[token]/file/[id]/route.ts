// src/app/api/c/[token]/file/route.ts
import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireCustomerForToken } from "@/lib/requireCustomerServer";
import { google } from "googleapis";
import { Readable } from "node:stream";

export const runtime = "nodejs";

function getPrivateKey(): string {
  const b64 = process.env.GOOGLE_SERVICE_PRIVATE_KEY_B64;
  if (b64) return Buffer.from(b64, "base64").toString("utf8");
  const raw = process.env.GOOGLE_SERVICE_PRIVATE_KEY || "";
  if (!raw) throw new Error("Missing GOOGLE_SERVICE_PRIVATE_KEY(_B64)");
  return raw.replace(/\\n/g, "\n");
}

function makeDrive() {
  const email = process.env.GOOGLE_SERVICE_EMAIL;
  if (!email) throw new Error("Missing GOOGLE_SERVICE_EMAIL");
  const auth = new google.auth.JWT({
    email,
    key: getPrivateKey(),
    scopes: ["https://www.googleapis.com/auth/drive.readonly"],
  });
  return google.drive({ version: "v3", auth });
}

export async function GET(
  req: NextRequest,
  { params }: { params: { token: string } }
) {
  try {
    const token = params.token;
    const fileId = req.nextUrl.searchParams.get("id") || "";
    if (!fileId) return new Response("Missing id", { status: 400 });

    // Enforce customer session for THIS share token
    await requireCustomerForToken(token);

    // Resolve the album's Drive folder
    const share = await prisma.share.findFirst({
      where: { token },
      select: { album: { select: { driveFolderId: true } } },
    });
    const folderId = share?.album?.driveFolderId;
    if (!folderId) return new Response("Album has no Drive folder", { status: 404 });

    const drive = makeDrive();

    // Guard: ensure the file actually lives in that folder
    const metaRes = await drive.files.get({
      fileId,
      fields: "id,name,mimeType,parents,size",
      supportsAllDrives: true,
    });
    const meta = metaRes.data;
    const parents = meta.parents || [];
    if (!parents.includes(folderId)) {
      return new Response("Forbidden", { status: 403 });
    }

    // Stream original bytes
    const mediaRes = await drive.files.get(
      { fileId, alt: "media", supportsAllDrives: true },
      { responseType: "stream" }
    );

    const nodeStream = mediaRes.data as unknown as NodeJS.ReadableStream;
    const webStream =
      // @ts-ignore - toWeb exists in Node 18+
      (Readable.toWeb ? Readable.toWeb(nodeStream) : (nodeStream as any));

    const headers = new Headers();
    headers.set("Content-Type", meta.mimeType || "application/octet-stream");
    headers.set(
      "Content-Disposition",
      `inline; filename="${encodeURIComponent(meta.name || fileId)}"`
    );
    headers.set("Cache-Control", "public, max-age=3600, s-maxage=3600");
    if (meta.size) headers.set("Content-Length", String(meta.size));

    return new Response(webStream as any, { status: 200, headers });
  } catch (e: any) {
    return new Response(e?.message || "Drive fetch failed", { status: 500 });
  }
}