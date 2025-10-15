// src/components/layout/Nav.tsx
"use client";

import Link from "next/link";
import MagneticButton from "@/components/ui/MagneticButton";
import { useEffect, useRef, useState } from "react";

type Props = { isAdmin?: boolean }; // ← add

const NAV = [
  { id: "work", label: "Work", href: "#portfolio" },
  { id: "services", label: "Services", href: "#services" },
  { id: "studio", label: "Studio", href: "#studio" },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
];

const OBSERVE_IDS = [
  "hero",
  "portfolio",
  "work",
  "services",
  "studio",
  "about",
  "testimonials",
  "contact",
];

export default function Nav({ isAdmin = false }: Props) { // ← add prop
  const [active, setActive] = useState<string>("hero");
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const topsRef = useRef<{ id: string; top: number }[]>([]);

  const normalize = (id: string) => (id === "portfolio" ? "work" : id);

  const measure = () => {
    const list: { id: string; top: number }[] = [];
    for (const id of OBSERVE_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      list.push({ id, top: window.scrollY + rect.top });
    }
    topsRef.current = list.sort((a, b) => a.top - b.top);
  };

  const updateActive = () => {
    const headerH = (headerRef.current?.getBoundingClientRect().height ?? 64) + 4;
    const y = window.scrollY + headerH;
    let current = "hero";
    for (const item of topsRef.current) {
      if (y >= item.top) current = normalize(item.id);
      else break;
    }
    setActive(current);
  };

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) setActive(normalize(hash));

    measure();
    updateActive();

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          updateActive();
          ticking = false;
        });
      }
    };
    const onResize = () => { measure(); updateActive(); };
    const onHash = () => setActive(normalize(window.location.hash.replace("#", "") || "hero"));

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("hashchange", onHash);

    const t = setTimeout(() => { measure(); updateActive(); }, 300);
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  const NavLink = ({ id, label, href }: { id: string; label: string; href: string }) => {
    const isActive = active === id;
    return (
      <a
        href={href}
        onClick={() => setActive(id)}
        aria-current={isActive ? "page" : undefined}
        className={`nav-link ${isActive ? "is-active" : "text-zinc-400 hover:text-white"}`}
      >
        {label}
        <span className="nav-underline" aria-hidden="true" />
      </a>
    );
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0B0C]/80 backdrop-blur-sm"
    >
      <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 flex items-center justify-between h-14 md:h-16">
        <Link href="#hero" className="font-semibold">
          MPM <span className="font-normal">Studios</span>
        </Link>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-4" aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.id} id={n.id} label={n.label} href={n.href} />
          ))}

          {/* Admin link only for admins */}
          {isAdmin && (
            <a
              href="/admin"
              className="nav-link text-zinc-300 hover:text-white"
              aria-label="Admin dashboard"
            >
              Admin
              <span className="nav-underline" aria-hidden="true" />
            </a>
          )}

          <MagneticButton href="#contact" className="ml-2 h-9 px-3 text-sm">
            Book a shoot
          </MagneticButton>
        </nav>

        {/* Mobile */}
        <div className="md:hidden relative">
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="rounded-md border border-white/10 px-2 py-1"
          >
            ☰
          </button>
          {open && (
            <div className="absolute right-0 mt-2 w-44 rounded-lg border border-white/10 bg-[#111]/95 p-1 backdrop-blur">
              {NAV.map((n) => (
                <a
                  key={n.id}
                  href={n.href}
                  onClick={() => { setActive(n.id); setOpen(false); }}
                  className={`block rounded-md px-3 py-2 text-sm ${
                    active === n.id ? "bg-white/10 text-white" : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {n.label}
                </a>
              ))}

              {/* Admin (mobile) */}
              {isAdmin && (
                <a
                  href="/admin"
                  onClick={() => setOpen(false)}
                  className="mt-1 block rounded-md px-3 py-2 text-sm text-zinc-300 hover:text-white"
                >
                  Admin
                </a>
              )}

              <a
                href="#contact"
                onClick={() => { setActive("contact"); setOpen(false); }}
                className="mt-1 block rounded-md bg-white px-3 py-2 text-sm font-medium text-zinc-900"
              >
                Book a shoot
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}