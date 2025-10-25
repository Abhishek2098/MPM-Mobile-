"use client";

import { useState } from "react";
import { useStatusBanner } from "@/components/ui/status-banner";

export default function InviteForm({
  token,
  selfEmail,
}: {
  token: string;
  selfEmail?: string | null;
}) {
  const { show } = useStatusBanner();
  const [value, setValue] = useState("");
  const [sending, setSending] = useState(false);

  function parseEmails(raw: string) {
    const parts = raw
      .split(/[,\s]+/)
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);
    // basic RFC-ish email check
    const emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    return Array.from(new Set(parts)).filter((e) => emailRe.test(e));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;

    const emails = parseEmails(value);
    if (emails.length === 0) {
      show({ type: "error", message: "Add at least one valid email (comma or space separated)." });
      return;
    }
    const filtered = emails.filter((e) => e !== (selfEmail || "").toLowerCase());
    if (filtered.length === 0) {
      show({ type: "error", message: "You can’t invite your own email." });
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/customer/invite", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ token, emails: filtered }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) throw new Error(data?.error || "Failed to send invites");
      show({ type: "success", message: `Invites sent to ${filtered.join(", ")}` });
      setValue("");
    } catch (err: any) {
      show({ type: "error", message: err?.message || "Failed to send invites" });
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <label className="text-[11px] uppercase tracking-[.18em] text-zinc-400">
        Invite by email (comma separated)
      </label>
      <input
        className="input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="friend1@example.com, friend2@example.com"
      />
      <div className="flex items-center gap-2">
        <button
          type="submit"
          disabled={sending}
          aria-busy={sending}
          className="rounded-lg bg-white text-zinc-900 px-4 py-2 text-sm font-medium hover:bg-zinc-100 disabled:opacity-50 inline-flex items-center gap-2"
        >
          {sending && (
            <span
              className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-zinc-900 border-t-transparent"
              aria-hidden
            />
          )}
          {sending ? "Sending…" : "Send invites"}
        </button>
        <p className="text-xs text-zinc-400">
          We’ll email them a link to this album. They’ll use their own email + OTP to access.
        </p>
      </div>
    </form>
  );
}