// src/app/api/customer/session/route.ts
import { NextResponse } from "next/server";
import { getFirebaseAdminAuth } from "@/lib/firebaseAdmin";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const { idToken } = await req.json().catch(() => ({}));
    if (!idToken) {
      return NextResponse.json(
        { ok: false, error: "MISSING_ID_TOKEN" },
        { status: 400 }
      );
    }

    const adminAuth = getFirebaseAdminAuth();

    // Verify the Firebase ID token
    const decoded = await adminAuth.verifyIdToken(idToken);

    // (optional hard check) ensure token belongs to the same project
    const projectId = process.env.FIREBASE_PROJECT_ID!;
    if (decoded.aud !== projectId) {
      return NextResponse.json(
        { ok: false, error: "AUDIENCE_MISMATCH" },
        { status: 401 }
      );
    }

    // Create a short session cookie (7 days is typical)
    const expiresInMs = 7 * 24 * 60 * 60 * 1000;
    const sessionCookie = await adminAuth.createSessionCookie(idToken, {
      expiresIn: expiresInMs,
    });

    const res = NextResponse.json({ ok: true });
    res.cookies.set("customer_session", sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: Math.floor(expiresInMs / 1000),
    });
    return res;
  } catch (err: any) {
    console.error("customer/session error:", err?.message || err);
    return NextResponse.json({ ok: false, error: "Auth failed" }, { status: 401 });
  }
}