// // src/lib/adminOnly.ts
// import "server-only";
// import { cookies } from "next/headers";
// import { verifyAdminToken } from "./adminAuth";

// /**
//  * For API routes: returns { ok, payload? } so callers can 401.
//  * Keeps your previous call-site shape intact.
//  */
// export async function requireAdmin() {
//   const jar = await cookies();
//   const token = jar.get("admin_session")?.value ?? null;
//   const payload = await verifyAdminToken(token);
//   return { ok: Boolean(payload), payload };
// }

// /**
//  * Helper that throws a Response 401 for quick guarding:
//  * 
//  *   await requireAdminOrThrow();
//  *   // ...handler code...
//  */
// export async function requireAdminOrThrow() {
//   const { ok } = await requireAdmin();
//   if (!ok) {
//     throw new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), {
//       status: 401,
//       headers: { "Content-Type": "application/json" },
//     });
//   }
// }


import { cookies } from "next/headers";
import { verifyAdminToken } from "./adminAuth";

export async function requireAdmin() {
  const jar = await cookies();
  const token = jar.get("admin_session")?.value ?? null;
  const ok = verifyAdminToken(token);
  return { ok };
}