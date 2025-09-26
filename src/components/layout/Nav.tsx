"use client";

import { useEffect, useMemo, useState } from "react";
import clsx from "clsx";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "studio", label: "Studio" },   // stub (won't highlight until the section exists)
  { id: "about", label: "About" },     // stub
  { id: "contact", label: "Contact" }, // can be a section or a page later
];

export default function Nav() {
  const [active, setActive] = useState<string>("");

  // Observe section visibility to set `active`
  useEffect(() => {
    const sections = LINKS
      .map(l => document.getElementById(l.id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        // Pick the most visible section near top
        const topMost = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (topMost?.target?.id) setActive(topMost.target.id);
      },
      {
        rootMargin: "-20% 0px -70% 0px", // triggers when section is near top
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const handleClick = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    // Optimistic highlight so it feels instant
    setActive(id);
    // Also push hash (optional)
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/70 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <a href="/" className="text-lg font-semibold tracking-tight">MPM Studios</a>

        <ul className="flex items-center gap-6 text-sm text-zinc-300">
          {LINKS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={handleClick(id)}
                className={clsx(
                  "transition-colors hover:text-white",
                  active === id && "text-white"
                )}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={handleClick("contact")}
              className={clsx(
                "rounded-lg bg-white/10 px-3 py-1.5 text-white hover:bg-white/20",
                active === "contact" && "bg-white/20"
              )}
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
