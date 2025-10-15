// src/app/admin/layout.tsx
import "@/app/globals.css";
import Link from "next/link";
import { cookies } from "next/headers";

export const metadata = { title: "Admin · MPM Studios" };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Check cookie server-side (Next 15 requires awaiting cookies())
  const token = (await cookies()).get("admin_session")?.value;
  const isAuthed = Boolean(token);

  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#0B0B0C] text-zinc-100 antialiased">
        {/* Hide the public site header that comes from the root layout */}
        <style>{`[data-site-header]{display:none !important}`}</style>

        {/* Admin top bar */}
        <header className="border-b border-white/10 bg-[#0B0B0C]/90 backdrop-blur">
          <div className="mx-auto max-w-screen-xl px-4 sm:px-6 h-12 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/admin" className="text-sm font-medium hover:text-white">
                Admin
              </Link>

              {isAuthed && (
                <nav className="hidden sm:flex items-center gap-4 text-sm text-zinc-400">
                  <Link href="/admin" className="hover:text-white">Dashboard</Link>
                  <Link href="/admin/enquiries" className="hover:text-white">Enquiries</Link>
                  <Link href="/admin/portfolio" className="hover:text-white">Portfolio</Link>
                </nav>
              )}
            </div>

            <div>
              {isAuthed ? (
                <form action="/admin/logout" method="post">
                  <button
                    type="submit"
                    className="rounded-md border border-white/10 px-3 py-1.5 text-sm hover:bg-white/10"
                  >
                    Sign out
                  </button>
                </form>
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
        </header>

        <main className="mx-auto max-w-screen-xl px-4 sm:px-6 py-6">{children}</main>
      </body>
    </html>
  );
}