"use client";
import { useEffect, useState } from "react";
import clsx from "clsx";

const LINKS = [
  { id: "work", label: "Work", href: "#work" },
  { id: "services", label: "Services", href: "#services" },
  { id: "studio", label: "Studio", href: "#studio" },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [active, setActive] = useState<string>("");

  // Highlight the link for the section that's in view
  useEffect(() => {
    const idsToObserve = LINKS.map(l => l.id);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0.01 }
    );

    idsToObserve.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    return () => obs.disconnect();
  }, []);

  return (
    <header
      className={clsx(
        // FORCE a dark nav surface so it looks right in both light/dark pages
        "sticky top-0 z-50",
        "border-b border-white/10",
        "bg-[#0b0b0c]/90 text-white backdrop-blur"
      )}
    >
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between px-6 sm:px-8">
        <a href="#work" className="font-semibold tracking-tight">
          MPM Studios
        </a>

        <nav aria-label="Main">
          <ul className="flex items-center gap-8 text-sm">
            {LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={l.href}
                  className={clsx(
                    "relative text-zinc-300 hover:text-white transition-colors",
                    // underline-on-active
                    "after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300",
                    active === l.id && "text-white after:w-full"
                  )}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#contact"
          className="rounded-lg bg-white px-3.5 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-200"
        >
          Book a shoot
        </a>
      </div>
    </header>
  );
}
