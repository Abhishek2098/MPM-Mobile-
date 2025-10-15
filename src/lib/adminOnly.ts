// src/lib/adminOnly.ts
import { cookies } from "next/headers";

export async function requireAdmin() {
  const store = await cookies();
  return Boolean(store.get("admin_session")?.value);
}