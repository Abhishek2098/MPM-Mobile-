// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/layout/Nav";

export const metadata: Metadata = {
  title: "MPM Studios",
  description: "Photography portfolio",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0B0B0C] text-zinc-100 antialiased">

        <Nav />
        <main>{children}</main>
      </body>
    </html>
  );
}
