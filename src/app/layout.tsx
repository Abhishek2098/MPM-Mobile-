// src/app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MPM Studios",
  description: "Photography portfolio",
  metadataBase: new URL("https://www.mpm-studios.com"), // TODO: update to the final domain
  openGraph: {
    title: "MPM Studios",
    description: "Photography portfolio",
    url: "https://www.mpm-studios.com",
    siteName: "MPM Studios",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "MPM Studios" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MPM Studios",
    description: "Photography portfolio",
    images: ["/og.jpg"],
  },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth bg-zinc-950 text-zinc-100">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-dvh`}>
        {/* Sticky site header */}
        <header className="sticky top-0 z-50 bg-zinc-950/70 backdrop-blur border-b border-zinc-800/80">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <Nav />
          </div>
        </header>

        {/* Main content area (pt-8 gives breathing room below the header) */}
        <main className="mx-auto max-w-7xl px-6 sm:px-8 pt-8">
          {children}
        </main>

       
        <footer className="mt-24 border-t border-zinc-800/80">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 py-10">
            <p className="text-sm text-zinc-400">© {new Date().getFullYear()} MPM Studios. All rights reserved.</p>
          </div>
        </footer>
        
      </body>
    </html>
  );
}
