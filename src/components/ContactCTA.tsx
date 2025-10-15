// src/components/ContactCTA.tsx
"use client";

import SectionHeader from "@/components/SectionHeader";
import { useState, useRef } from "react";

export default function ContactCTA() {
  // page.tsx wraps this with: <section id="contact" className="section">
  const input =
    "h-11 w-full rounded-lg border border-white/10 bg-white/5 px-3 outline-none focus:border-white/20";
  const label = "text-[11px] uppercase tracking-[.18em] text-zinc-400";

  const formRef = useRef<HTMLFormElement | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const emailOk = (s: string) => /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(s);
  const phoneOk = (s: string) => /^[6-9]\d{9}$/.test(s); // India: 10 digits, starts 6–9

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSuccess(null);
    setErrors({});

    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const service = String(fd.get("service") || "");
    const preferredDate = String(fd.get("preferredDate") || ""); // IMPORTANT: field name matches API
    const message = String(fd.get("message") || "");

    // client validation (same rules as server)
    const errs: Record<string, string> = {};
    if (name.length < 2) errs.name = "Please enter your full name.";
    if (!emailOk(email)) errs.email = "Please enter a valid email address.";
    if (!phoneOk(phone)) errs.phone = "Phone must be 10 digits starting 6–9.";

    setErrors(errs);
    if (Object.keys(errs).length) return;

    try {
      setSubmitting(true);
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          service: service || undefined,
          preferredDate: preferredDate || undefined,
          message: message || undefined,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setErrors(data?.errors ?? { form: "Something went wrong. Please try again." });
        return;
      }

      setSuccess("Thanks! I’ll get back to you within 24 hours.");
      formRef.current?.reset();
    } catch {
      setErrors({ form: "Network error. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6 md:space-y-8">
      <SectionHeader
        eyebrow="Contact"
        title="Book your session"
        subtitle="Tell me a bit about your shoot and I’ll get back within 24 hours."
      />

      {/* Card */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:p-6">
        <form ref={formRef} onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* NAME */}
          <div className="md:col-span-6">
            <label className={label} htmlFor="name">Name</label>
            <input id="name" name="name" className={input} placeholder="Your name" autoComplete="name" />
            {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
          </div>

          {/* EMAIL */}
          <div className="md:col-span-6">
            <label className={label} htmlFor="email">Email</label>
            <input id="email" name="email" type="email" className={input} placeholder="you@example.com" autoComplete="email" />
            {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
          </div>

          {/* PHONE */}
          <div className="md:col-span-6">
            <label className={label} htmlFor="phone">Phone</label>
            <input id="phone" name="phone" inputMode="numeric" pattern="[0-9]*" className={input} placeholder="+91…" autoComplete="tel" />
            {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
          </div>

          {/* SERVICE */}
          <div className="md:col-span-6">
            <label className={label} htmlFor="service">Service</label>
            <select id="service" name="service" defaultValue="" className={input}>
              <option value="" disabled>Pick one</option>
              <option>Weddings</option>
              <option>Portraits</option>
              <option>Editorial</option>
              <option>Product</option>
              <option>Brand</option>
            </select>
          </div>

          {/* DATE — keep dark UI; name matches API */}
          <div className="md:col-span-6">
            <label className={label} htmlFor="preferredDate">Preferred date</label>
            <input
              id="preferredDate"
              name="preferredDate"
              type="date"
              className={input}
              // optional: prevent past dates
              min={new Date().toISOString().split("T")[0]}
            />
          </div>

          {/* (Optional) EMPTY CELL TO KEEP GRID BALANCED ON MD+ */}
          <div className="hidden md:block md:col-span-6" />

          {/* MESSAGE */}
          <div className="md:col-span-12">
            <label className={label} htmlFor="message">Tell me about your shoot</label>
            <textarea
              id="message"
              name="message"
              className="min-h-[140px] w-full rounded-lg border border-white/10 bg-white/5 p-3 outline-none focus:border-white/20"
              placeholder="What are you planning? Any references, dates, or constraints?"
            />
          </div>

          {/* FORM-LEVEL ERRORS / SUCCESS */}
          {errors.form && (
            <div className="md:col-span-12">
              <p role="alert" className="rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
                {errors.form}
              </p>
            </div>
          )}
          {success && (
            <div className="md:col-span-12">
              <p role="status" className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">
                {success}
              </p>
            </div>
          )}

          {/* SUBMIT (left-aligned) */}
          <div className="md:col-span-4">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-white px-5 text-sm font-medium text-zinc-900 hover:bg-zinc-100 disabled:opacity-60"
            >
              {submitting ? "Sending…" : "Send inquiry"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}