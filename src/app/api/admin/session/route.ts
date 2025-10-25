// // src/app/api/admin/session/route.ts
// import { NextResponse } from "next/server";
// import { checkPassword, makeAdminToken, setAdminCookie } from "@/lib/adminAuth";

// export const runtime = "nodejs";

// async function readBody(req: Request): Promise<Record<string, any>> {
//   const ct = req.headers.get("content-type") || "";
//   try {
//     if (ct.includes("application/json")) return await req.json();
//     if (
//       ct.includes("application/x-www-form-urlencoded") ||
//       ct.includes("multipart/form-data")
//     ) {
//       const fd = await req.formData();
//       return Object.fromEntries(fd.entries());
//     }
//   } catch {
//     /* noop */
//   }
//   return {};
// }

// export async function POST(req: Request) {
//   try {
//     const body = await readBody(req);
//     const password = String(body.password ?? body.pass ?? body.pw ?? "");
//     const next = String(body.next ?? "").trim();

//     if (!checkPassword(password)) {
//       // Return JSON 401 (your UI can show a message)
//       return NextResponse.json({ ok: false, error: "Invalid password" }, { status: 401 });
//     }

//     const token = await makeAdminToken();

//     // If the browser posted a real HTML form, redirect after setting cookie.
//     const accept = req.headers.get("accept") || "";
//     const isHtml = accept.includes("text/html");

//     if (isHtml && next) {
//       const res = NextResponse.redirect(new URL(next, req.url));
//       setAdminCookie(res.headers, token);
//       return res;
//     }

//     // Default JSON response (for fetch/AJAX clients)
//     const res = NextResponse.json({ ok: true });
//     setAdminCookie(res.headers, token);
//     return res;
//   } catch (e: any) {
//     return NextResponse.json(
//       { ok: false, error: e?.message || "Login failed" },
//       { status: 500 }
//     );
//   }
// }



import { NextResponse } from "next/server";
import { checkPassword, makeAdminToken, setAdminCookie } from "@/lib/adminAuth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const ct = req.headers.get("content-type") ?? "";
  let password = "";
  try {
    if (ct.includes("application/json")) {
      const body = await req.json();
      password = String(body.password ?? body.pass ?? "");
    } else {
      const fd = await req.formData();
      password = String(fd.get("password") ?? fd.get("pass") ?? "");
    }
  } catch {}

  if (!checkPassword(password)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const token = makeAdminToken();
  const res = NextResponse.json({ ok: true });
  setAdminCookie(res, token);
  return res;
}