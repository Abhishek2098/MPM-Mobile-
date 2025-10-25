// src/lib/requireAdminServer.ts
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/** true/false check you can use inside server components */
export async function hasAdminSession() {
  const c = await cookies();
  return Boolean(c.get("admin_session")?.value);
}

/** Use at top of admin server components: await requireAdmin('/admin/page') */
export async function requireAdmin(nextPath = "/admin") {
  const ok = await hasAdminSession();
  if (!ok) {
    redirect(`/admin/login?next=${encodeURIComponent(nextPath)}`);
  }
}