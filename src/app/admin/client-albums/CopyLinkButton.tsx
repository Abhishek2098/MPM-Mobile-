"use client";

import { useState } from "react";

export default function CopyLinkButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          // noop
        }
      }}
      className="rounded-lg px-3 py-2 ring-1 ring-zinc-700 hover:bg-zinc-900"
      aria-label="Copy share link"
      title="Copy share link"
    >
      {copied ? "Copied!" : "Copy link"}
    </button>
  );
}