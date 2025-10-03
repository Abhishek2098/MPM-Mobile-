// src/app/layout.tsx
import "./globals.css";
import Nav from "../components/layout/Nav";

export const metadata = {
  title: "MPM Studios",
  description: "Photography portfolio.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* no max-w or mx-auto here */}
      <body className="bg-zinc-950 text-zinc-100 antialiased">
        {/* Nav should span full width; it manages its own inner container */}
        <Nav />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}