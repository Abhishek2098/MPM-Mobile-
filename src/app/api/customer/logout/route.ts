// // src/app/api/customer/logout/route.ts
// import { NextResponse } from "next/server";
// import { clearCustomerCookie } from "@/lib/customerAuth";

// // Decide where to send the user after logout (defaults to home)
// function computeNext(req: Request) {
//   const url = new URL(req.url);
//   const q = url.searchParams.get("next");
//   if (q) return q;

//   // try Referer (so clicking "Sign out" on /c/<token> keeps that token)
//   const ref = req.headers.get("referer");
//   if (ref) {
//     try {
//       const p = new URL(ref);
//       if (/^\/c\/[A-Za-z0-9_\-]+$/.test(p.pathname)) return p.pathname;
//     } catch {}
//   }
//   return "/";
// }

// function redirectResponse(req: Request, nextPath: string) {
//   const login = new URL(
//     `/customer/login?next=${encodeURIComponent(nextPath)}`,
//     req.url
//   );
//   const res = NextResponse.redirect(login, { status: 302 });
//   clearCustomerCookie(res.headers); // HttpOnly cookie cleared
//   return res;
// }

// export async function GET(req: Request) {
//   const nextPath = computeNext(req);
//   return redirectResponse(req, nextPath);
// }

// export async function POST(req: Request) {
//   const nextPath = computeNext(req);
//   return redirectResponse(req, nextPath);
// }



// src/app/api/customer/logout/route.ts
import { NextResponse } from "next/server";
import { clearCustomerCookie } from "@/lib/customerAuth";

export const dynamic = "force-dynamic";

/** Build a safe redirect to the customer login, optionally with ?next=/c/<token> */
function buildLoginRedirect(req: Request, nextPath?: string | null) {
  // Only allow /c/<token> pattern; ignore anything else for safety
  const safeNext =
    nextPath && /^\/c\/[A-Za-z0-9_-]+$/.test(nextPath) ? nextPath : null;

  const dest =
    "/customer/login" + (safeNext ? `?next=${encodeURIComponent(safeNext)}` : "");
  return new URL(dest, req.url);
}

async function doLogout(req: Request, formData: FormData | null) {
  const url = new URL(req.url);

  // Priority: form "next" → query "next" → Referer path (/c/<token>) → null
  let next =
    (formData?.get("next") as string | null) ??
    url.searchParams.get("next") ??
    null;

  if (!next) {
    const ref = req.headers.get("referer") || "";
    try {
      const p = new URL(ref);
      if (p.pathname.startsWith("/c/")) next = p.pathname;
    } catch {
      /* ignore */
    }
  }

  const res = NextResponse.redirect(buildLoginRedirect(req, next));
  clearCustomerCookie(res.headers); // clears customer_session cookie
  return res;
}

export async function GET(req: Request) {
  return doLogout(req, null);
}

export async function POST(req: Request) {
  let fd: FormData | null = null;
  try {
    fd = await req.formData();
  } catch {
    /* ignore */
  }
  return doLogout(req, fd);
}