// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/layout/Nav";
import { Playfair_Display, Inter } from "next/font/google";
import { cookies } from "next/headers";
import { BannerProvider, StatusBanner } from "@/components/ui/status-banner";

const display = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"] });
const sans = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MPM Studios",
  description: "Photography portfolio",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Next 15 requires awaiting cookies()
  const cookieStore = await cookies();
  const isAdmin = Boolean(cookieStore.get("admin_session")?.value);

  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${sans.className} bg-[#0B0B0C] text-zinc-100 antialiased`}>
        <BannerProvider>
          <div className="site-vignette" />
          <svg
            className="fixed inset-0 z-10 pointer-events-none opacity-[.06] mix-blend-soft-light"
            aria-hidden="true"
          >
            <filter id="mpm-grain">
              <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#mpm-grain)" />
          </svg>

          {/* Tag so admin layout can hide this whole site header */}
          <header
            data-site-header
            className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0B0B0C]/80 backdrop-blur"
          >
            <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6">
              <Nav isAdmin={isAdmin} />
            </div>
          </header>

          <main className="pt-14 md:pt-16 mx-auto w-full max-w-screen-xl px-4 sm:px-6">
            {children}
          </main>

          {/* expose display font class to use on headings */}
          <style>{`.display { font-family: ${display.style.fontFamily}; }`}</style>

          {/* Global status banner (toast) */}
          <StatusBanner />
        </BannerProvider>
      </body>
    </html>
  );
}