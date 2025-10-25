"use client";

import { useRef } from "react";
import clsx from "clsx";

type Props = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  type?: "button" | "submit" | "reset";
};

/**
 * MagneticButton — gently follows the cursor.
 * - Works as <button> or link if `href` is provided.
 * - No layout shift; transforms reset on leave/blur.
 */
export default function MagneticButton({
  href,
  children,
  className = "",
  onClick,
  type = "button",
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const isCoarse = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches;

  const Base = (href ? "a" : "button") as any;

  const baseCls = clsx(
    "inline-flex items-center justify-center rounded-xl bg-white text-zinc-900",
    "h-11 px-5 text-sm font-medium",
    "shadow-[0_10px_30px_-12px_rgba(255,255,255,.25)]",
    "transition-transform will-change-transform",
    "select-none"
  );

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isCoarse) return;
    const el = ref.current!;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    // clamp to ~10px travel
    const dx = Math.max(-10, Math.min(10, (x / rect.width) * 20));
    const dy = Math.max(-10, Math.min(10, (y / rect.height) * 20));
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  };

  const reset = () => {
    const el = ref.current!;
    el.style.transform = "translate(0,0)";
  };

  return (
    <Base
      ref={ref}
      href={href}
      type={href ? undefined : type}
      onClick={onClick as any}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onBlur={reset}
      className={clsx(baseCls, className)}
    >
      {children}
    </Base>
  );
}