// src/app/api/admin/albums/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getDriveId } from "@/lib/drive-utils";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { verifyAdminToken } from "@/lib/adminAuth";

export const runtime = "nodejs";

/** Auth just for this route: returns true/false, never throws */
async function isAdmin() {
  const jar = await cookies();
  const token = jar.get("admin_session")?.value ?? null;
  const payload = await verifyAdminToken(token);
  return Boolean(payload);
}

/** Read JSON or form-data safely */
async function readBody(req: Request): Promise<Record<string, any>> {
  const ct = req.headers.get("content-type") || "";
  try {
    if (ct.includes("application/json")) return await req.json();
    if (
      ct.includes("application/x-www-form-urlencoded") ||
      ct.includes("multipart/form-data")
    ) {
      const fd = await req.formData();
      return Object.fromEntries(fd.entries());
    }
  } catch {
    /* noop */
  }
  return {};
}

function firstString(obj: Record<string, any>, keys: string[]): string {
  for (const k of keys) {
    const v = obj[k];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return "";
}

// ------- GET: list albums -------
export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const albums = await prisma.album.findMany({
      orderBy: { createdAt: "desc" },
      include: { _count: { select: { shares: true } } },
    });
    return NextResponse.json({ ok: true, albums });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e?.message || "Failed to load albums" },
      { status: 500 }
    );
  }
}

// ------- POST: create album -------
export async function POST(req: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const raw = await readBody(req);

    // Accept common aliases so UI/API stay in sync
    const name = firstString(raw, ["name", "albumName", "title"]);
    const driveRaw = firstString(raw, [
      "driveUrlOrId",
      "driveId",
      "drive",
      "folderId",
      "driveUrl",
      "url",
      "driveFolderId",
      "driveFolder",
    ]);

    if (!name || !driveRaw) {
      return NextResponse.json(
        { ok: false, error: "Name and Drive folder URL/ID are required" },
        { status: 400 }
      );
    }

    const driveFolderId = getDriveId(driveRaw);
    if (!driveFolderId) {
      return NextResponse.json(
        { ok: false, error: "Invalid Drive folder URL/ID" },
        { status: 400 }
      );
    }

    await prisma.album.create({ data: { name, driveFolderId } });

    revalidatePath("/admin/client-albums");
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e?.message || "Create failed" },
      { status: 500 }
    );
  }
}