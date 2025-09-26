export default function SectionHeader({
  eyebrow, title, subtitle,
}: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-10">
      <div className="text-xs uppercase tracking-[0.2em] text-zinc-400">{eyebrow}</div>
      <h2 className="mt-2 text-2xl md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 max-w-2xl text-zinc-300">{subtitle}</p>}
    </div>
  );
}
