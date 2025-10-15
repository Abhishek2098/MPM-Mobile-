// src/components/admin/AdminNav.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function NavItem({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(href + "/");

  return (
    <Link
      href={href}
      prefetch={false}
      className={`block rounded-lg px-3 py-2 text-sm transition-colors
        ${active ? "bg-white/10 text-white" : "text-zinc-400 hover:text-white hover:bg-white/[0.06]"}
      `}
    >
      {label}
    </Link>
  );
}

export default function AdminNav() {
  return (
    <nav className="space-y-1">
      <NavItem href="/admin" label="Dashboard" />
      <NavItem href="/admin/enquiries" label="Enquiries" />
      {/* Add more later: <NavItem href="/admin/portfolio" label="Portfolio" /> */}
    </nav>
  );
}