// src/app/admin/layout.tsx
import type { ReactNode } from "react";
import Link from "next/link";
import { cookies } from "next/headers";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const c = await cookies();
  const isAuthed = Boolean(c.get("admin_session")?.value);

  return (
    <>
      <style>{`[data-public-nav]{display:none!important}`}</style>

      <div className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0B0C]/80 backdrop-blur">
        <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 h-12 flex items-center justify-between">
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/admin" className="text-zinc-300 hover:text-white">Dashboard</Link>
            <Link href="/admin/enquiries" className="text-zinc-300 hover:text-white">Enquiries</Link>
            <Link href="/admin/portfolio" className="text-zinc-300 hover:text-white">Portfolio</Link>
            <Link href="/admin/client-albums" className="text-zinc-300 hover:text-white">Client albums</Link>
          </nav>

          {isAuthed ? (
            <Link
              href="/admin/logout"
              className="rounded-md border border-white/10 px-3 py-1.5 text-sm hover:bg-white/10"
            >
              Sign out
            </Link>
          ) : (
            <Link
              href="/admin/login"
              className="rounded-md border border-white/10 px-3 py-1.5 text-sm hover:bg-white/10"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>

      <main className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 pt-6">
        {children}
      </main>
    </>
  );
}