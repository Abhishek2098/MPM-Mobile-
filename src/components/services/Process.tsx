// src/components/services/Process.tsx
export default function Process() {
  const steps = [
    {
      k: "Pre-production",
      v: "Call, mood, schedule, and shotlist aligned.",
    },
    {
      k: "Shoot day",
      v: "Small crew, precise light, clear direction.",
    },
    {
      k: "Delivery",
      v: "Selects in 24h, finals in 3–5 days.",
    },
  ];

  return (
    <section aria-labelledby="process-title">
      <div className="mb-4">
        <h2 id="process-title" className="text-2xl sm:text-3xl font-semibold">
          The process
        </h2>
        <p className="mt-2 text-zinc-400">
          Smooth, collaborative, and focused on what matters—the story.
        </p>
      </div>

      <dl className="grid gap-4 sm:grid-cols-3">
        {steps.map((s, i) => (
          <div
            key={i}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-5 shadow-[0_1px_0_rgba(255,255,255,0.05)_inset]"
          >
            <dt className="text-xs uppercase tracking-wider text-zinc-400">
              {s.k}
            </dt>
            <dd className="mt-1 text-base">{s.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
