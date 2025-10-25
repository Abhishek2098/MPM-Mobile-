// src/app/api/enquiries/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { sendEnquiryEmail } from "@/lib/email";

export const runtime = "nodejs";

const Schema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Phone must be 10 digits starting 6–9."),
  service: z.string().optional().default(""),
  preferredDate: z.string().optional().default(""), // from <input type="date" />
  message: z.string().optional().default(""),
});

async function readBody(req: Request) {
  const c = req.headers.get("content-type") || "";
  if (c.includes("application/json")) return await req.json();
  if (c.includes("application/x-www-form-urlencoded")) {
    const fd = await req.formData();
    return Object.fromEntries(fd.entries());
  }
  try { return await req.json(); } catch {
    const fd = await req.formData();
    return Object.fromEntries(fd.entries());
  }
}

export async function POST(req: Request) {
  try {
    const raw = await readBody(req);
    const data = Schema.parse(raw);

    // ---- normalize date into Date | null for Prisma DateTime ----
    let pref: Date | null = null;
    if (data.preferredDate) {
      const d = new Date(data.preferredDate); // "YYYY-MM-DD"
      if (!Number.isNaN(d.valueOf())) pref = d;
    }

    // ---- persist ----
    const created = await prisma.enquiry.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        service: data.service || null,
        preferredDate: pref,  // ✅ Date or null (NOT a string)
        message: data.message || null,
      },
      select: { id: true },
    });

    // ---- notify (errors logged, don’t fail request) ----
    try {
      await sendEnquiryEmail({
        name: data.name,
        email: data.email,
        phone: data.phone,
        service: data.service || "",
        preferredDate: data.preferredDate || "",
        message: data.message || "",
      });
    } catch (e) {
      console.error("Resend error:", e);
    }

    return NextResponse.json({ ok: true, id: created.id }, { status: 201 });
  } catch (err: any) {
    // Surface useful info in server logs so we can see root cause
    console.error("Enquiry POST failed:", {
      message: err?.message,
      code: err?.code,
      meta: err?.meta,
      stack: err?.stack,
    });
    if (err?.name === "ZodError") {
      return NextResponse.json({ ok: false, errors: err.flatten() }, { status: 400 });
    }
    return NextResponse.json({ ok: false, error: "Failed to submit" }, { status: 500 });
  }
}

export async function GET() {
  const items = await prisma.enquiry.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
  });
  return NextResponse.json(items);
}