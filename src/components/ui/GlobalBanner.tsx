"use client";

import { useEffect, useState } from "react";

type Kind = "success" | "error" | "info";

export default function GlobalBanner() {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [kind, setKind] = useState<Kind>("info");

  useEffect(() => {
    const onShow = (e: Event) => {
      const { message, type, duration } = (e as CustomEvent).detail as {
        message: string;
        type?: Kind;
        duration?: number;
      };
      setMsg(message);
      setKind(type ?? "info");
      setOpen(true);
      const t = setTimeout(() => setOpen(false), duration ?? 2600);
      return () => clearTimeout(t);
    };
    window.addEventListener("mpm:banner", onShow as EventListener);
    return () => window.removeEventListener("mpm:banner", onShow as EventListener);
  }, []);

  if (!open) return null;

  const stripe =
    kind === "success" ? "bg-green-500" : kind === "error" ? "bg-red-500" : "bg-zinc-500";
  const Icon =
    kind === "success" ? CheckIcon : kind === "error" ? CrossIcon : InfoIcon;

  return (
    <div className="fixed top-3 left-1/2 -translate-x-1/2 z-[60]">
      <div className="pointer-events-auto flex items-stretch overflow-hidden rounded-xl bg-white text-zinc-900 shadow-xl ring-1 ring-black/10">
        <div className={`w-1.5 ${stripe}`} />
        <div className="flex items-center gap-2 px-4 py-2">
          <Icon />
          <span className="text-sm">{msg}</span>
          <button
            onClick={() => setOpen(false)}
            className="ml-2 rounded px-2 py-1 text-xs text-zinc-500 hover:text-black"
            aria-label="Dismiss"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg className="h-4 w-4 text-green-600" viewBox="0 0 20 20" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M16.704 5.296a1 1 0 010 1.414l-7.778 7.778a1 1 0 01-1.414 0L3.296 11.27a1 1 0 111.414-1.414l3.1 3.1 7.07-7.07a1 1 0 011.824.41z"
        clipRule="evenodd"
      />
    </svg>
  );
}
function CrossIcon() {
  return (
    <svg className="h-4 w-4 text-red-600" viewBox="0 0 20 20" fill="currentColor">
      <path d="M6.225 6.225a1 1 0 011.414 0L10 8.586l2.361-2.361a1 1 0 111.414 1.414L11.414 10l2.361 2.361a1 1 0 01-1.414 1.414L10 11.414l-2.361 2.361a1 1 0 01-1.414-1.414L8.586 10 6.225 7.639a1 1 0 010-1.414z" />
    </svg>
  );
}
function InfoIcon() {
  return (
    <svg className="h-4 w-4 text-zinc-700" viewBox="0 0 20 20" fill="currentColor">
      <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm-.75-9.5a.75.75 0 011.5 0v5a.75.75 0 01-1.5 0v-5zm.75-3a1 1 0 110 2 1 1 0 010-2z" />
    </svg>
  );
}