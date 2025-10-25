import { NextResponse } from "next/server";
import { requireCustomerForToken } from "@/lib/requireCustomerServer";
import { getDrive } from "@/lib/drive-server";

export const runtime = "nodejs";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;
  await requireCustomerForToken(token);

  const body = await req.json().catch(() => ({}));
  let ids: string[] = Array.isArray(body?.ids) ? body.ids : [];
  ids = [...new Set(ids)].slice(0, 500); // safety cap

  if (ids.length === 0) {
    return NextResponse.json({ ok: false, error: "No file ids" }, { status: 400 });
  }

  const drive = await getDrive();

  // Node streams + archiver → Response
  const { default: archiver } = await import("archiver");
  const { PassThrough } = await import("stream");
  const zipStream = archiver("zip", { zlib: { level: 9 } });
  const out = new PassThrough();

  // Start pumping immediately
  const headers = new Headers({
    "Content-Type": "application/zip",
    "Content-Disposition": `attachment; filename="album-${token}.zip"`,
  });

  // when archiver finishes, it will end the PassThrough
  zipStream.on("error", (err) => {
    out.emit("error", err);
  });
  zipStream.pipe(out);

  // enqueue all files
  for (const id of ids) {
    try {
      const meta = await drive.files.get({ fileId: id, fields: "name" });
      const name = meta.data.name || `${id}.jpg`;
      const res = await drive.files.get(
        { fileId: id, alt: "media" as any },
        { responseType: "stream" as any }
      );
      zipStream.append(res.data as unknown as NodeJS.ReadableStream, { name });
    } catch {
      // skip broken files
    }
  }
  zipStream.finalize();

  return new NextResponse(out as any, { headers });
}