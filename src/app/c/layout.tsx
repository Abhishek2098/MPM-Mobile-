// src/app/c/layout.tsx
import type { ReactNode } from "react";

export default function CustomerLayout({ children }: { children: ReactNode }) {
  // Hide the public header on customer pages (same trick as /admin)
  return (
    <>
      <style>{`[data-public-nav]{display:none!important}`}</style>
      <main className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 pt-8 pb-16">
        {children}
      </main>
    </>
  );
}