// src/components/ContactCTA.tsx
"use client";

import SectionHeader from "@/components/SectionHeader";

export default function ContactCTA() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 sm:px-8 py-12 sm:py-14">
      <SectionHeader
        eyebrow="Contact"
        title="Book your session"
        subtitle="Tell me a bit about your shoot and I'll get back within 24 hours."
      />

      <form className="mt-6 grid gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 sm:p-8" method="post" action="#">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="block text-xs uppercase tracking-wider text-zinc-400">Name</label>
            <input id="name" name="name" required
              className="mt-2 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 outline-none placeholder:text-zinc-500 focus:border-white/25"
              placeholder="Your name" />
          </div>
          <div>
            <label htmlFor="email" className="block text-xs uppercase tracking-wider text-zinc-400">Email</label>
            <input id="email" name="email" type="email" required
              className="mt-2 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 outline-none placeholder:text-zinc-500 focus:border-white/25"
              placeholder="you@example.com" />
          </div>
          <div>
            <label htmlFor="phone" className="block text-xs uppercase tracking-wider text-zinc-400">Phone</label>
            <input id="phone" name="phone" type="tel"
              className="mt-2 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 outline-none placeholder:text-zinc-500 focus:border-white/25"
              placeholder="+91…" />
          </div>
          <div>
            <label htmlFor="service" className="block text-xs uppercase tracking-wider text-zinc-400">Service</label>
            <select id="service" name="service"
              className="mt-2 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 outline-none focus:border-white/25" defaultValue="">
              <option value="" disabled>Pick one</option>
              <option>Portraits</option><option>Product</option><option>Events</option><option>Brand/Editorial</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="date" className="block text-xs uppercase tracking-wider text-zinc-400">Preferred date</label>
            <input id="date" name="date" type="date"
              className="mt-2 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 outline-none focus:border-white/25" />
          </div>
          <div>
            <label htmlFor="location" className="block text-xs uppercase tracking-wider text-zinc-400">Location</label>
            <input id="location" name="location"
              className="mt-2 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 outline-none placeholder:text-zinc-500 focus:border-white/25"
              placeholder="City / Studio" />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-xs uppercase tracking-wider text-zinc-400">Tell me about your shoot</label>
          <textarea id="message" name="message" rows={5}
            className="mt-2 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 outline-none placeholder:text-zinc-500 focus:border-white/25"
            placeholder="What are you planning? Any references, dates, or constraints?" />
        </div>

        <div className="pt-2">
          <button type="submit"
            className="w-full rounded-lg bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-200 transition">
            Send
          </button>
        </div>
      </form>
    </section>
  );
}
