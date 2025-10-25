// src/lib/requireAdminServer.ts
import { cookies } from "next/headers";

// returns true/false; use at top of server pages/loaders
export async function hasAdminSession() {
  const jar = await cookies();
  return Boolean(jar.get("admin_session")?.value);
}