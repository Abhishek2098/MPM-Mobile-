// src/app/customer/login/page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

type Phase = "email" | "code";

export default function CustomerLoginPage() {
  const router = useRouter();
  const sp = useSearchParams();

  const nextUrl = useMemo(() => sp.get("next") || "/", [sp]);
  const prefill = useMemo(() => sp.get("prefill") || "", [sp]);

  const [phase, setPhase] = useState<Phase>("email");
  const [email, setEmail] = useState("");
  const [emailLocked, setEmailLocked] = useState(false);
  const [sending, setSending] = useState(false);

  const [code, setCode] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // If invite included ?prefill=…, resolve it server-side, lock the email input,
  // and auto-request an OTP.
  useEffect(() => {
    let cancelled = false;
    async function bootstrap() {
      if (!prefill) return;
      try {
        setSending(true);
        const r = await fetch("/api/customer/prefill/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: prefill }),
        });
        const j = await r.json();
        if (!r.ok || !j?.ok) throw new Error(j?.error || "Invalid link");
        if (cancelled) return;

        setEmail(j.email);
        setEmailLocked(true);

        // auto-request OTP for this email
        const r2 = await fetch("/api/customer/otp/request", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: j.email, next: nextUrl }),
        });
        const j2 = await r2.json();
        if (!r2.ok || !j2?.ok) throw new Error(j2?.error || "Failed to send code");

        setPhase("code");
        setError(null);
      } catch (e: any) {
        setError(e?.message || "Could not prepare login");
      } finally {
        if (!cancelled) setSending(false);
      }
    }
    bootstrap();
    return () => {
      cancelled = true;
    };
  }, [prefill, nextUrl]);

  async function handleSend(e?: React.FormEvent) {
    e?.preventDefault();
    if (sending) return;
    setError(null);
    setSending(true);
    try {
      const r = await fetch("/api/customer/otp/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, next: nextUrl }),
      });
      const j = await r.json();
      if (!r.ok || !j?.ok) throw new Error(j?.error || "Failed to send code");
      setPhase("code");
    } catch (err: any) {
      setError(err?.message || "Send failed");
    } finally {
      setSending(false);
    }
  }

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    if (verifying) return;
    setError(null);
    setVerifying(true);
    try {
      const r = await fetch("/api/customer/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code, next: nextUrl }),
      });
      const j = await r.json();
      if (!r.ok || !j?.ok) throw new Error(j?.error || "Incorrect code");
      router.replace(nextUrl || "/");
      router.refresh();
    } catch (err: any) {
      setError(err?.message || "Verify failed");
    } finally {
      setVerifying(false);
    }
  }

  return (
    <div className="max-w-md mx-auto py-16">
      <h1 className="text-2xl font-semibold mb-6">Access your album</h1>

      {error && (
        <div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
          {error}
        </div>
      )}

      {phase === "email" && (
        <form onSubmit={handleSend} className="space-y-3">
          <label className="block text-sm text-zinc-400">Email address</label>
          <input
            type="email"
            value={email}
            disabled={sending || emailLocked}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-md bg-black/20 border border-white/10 px-3 py-2 outline-none disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={sending || !email}
            className="rounded-md border border-white/10 px-3 py-1.5 text-sm hover:bg-white/10 disabled:opacity-60"
          >
            {sending ? "Sending…" : "Send code"}
          </button>
        </form>
      )}

      {phase === "code" && (
        <form onSubmit={handleVerify} className="space-y-3">
          <div className="text-sm text-zinc-400">
            We sent a 6-digit code to <span className="text-white">{email}</span>
          </div>
          <input
            inputMode="numeric"
            pattern="\d{6}"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
            placeholder="123456"
            className="w-40 tracking-widest text-center text-lg rounded-md bg-black/20 border border-white/10 px-3 py-2 outline-none"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={verifying || code.length !== 6}
              className="rounded-md border border-white/10 px-3 py-1.5 text-sm hover:bg-white/10 disabled:opacity-60"
            >
              {verifying ? "Verifying…" : "Verify"}
            </button>
            {!emailLocked && (
              <button
                type="button"
                disabled={sending}
                onClick={handleSend}
                className="rounded-md border border-white/10 px-3 py-1.5 text-sm hover:bg-white/10 disabled:opacity-60"
              >
                Resend
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
}