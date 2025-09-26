"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "studio", label: "Studio" },   // add the section later
  { id: "about", label: "About" },     // add the section later
  { id: "contact", label: "Contact" }, // can be a section or a page
];

export default function Nav() {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const sections = LINKS
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);

    if (sections.length === 0) return;

    // Adjust for sticky header height so a section is considered "active"
    // slightly before it hits the very top.
    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry that's most visible
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) setActive(visible.target.id);
      },
      {
        // Root is the viewport
        root: null,
        // Trigger when ~40% of a section is visible
        threshold: [0.4],
        // Account for the sticky header height (e.g. 80px)
        rootMargin: "-80px 0px -40% 0px",
      }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Optional: smooth-scroll on click (scroll-smooth already does this for anchors,
  // but this also prevents default page reflow and works even if you later replace <a> with <button>).
  const handleNavClick = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    // Manually set active instantly (IntersectionObserver will catch up)
    setActive(id);
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/70 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <a href="/" className="text-lg font-semibold tracking-tight">
          MPM Studios
        </a>

        <ul className="flex items-center gap-6 text-sm text-zinc-300">
          {LINKS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={handleNavClick(id)}
                className={clsx(
                  "transition-colors",
                  active === id ? "text-white" : "hover:text-white"
                )}
                aria-current={active === id ? "page" : undefined}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
