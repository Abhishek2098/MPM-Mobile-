export default function TrustedBy() {
  const brands = ["Acme Foods", "Northline", "Daily Journal", "Studio 9", "Orbit Tech"];
  return (
    <section className="mx-auto max-w-7xl px-6 py-10 sm:px-8">
      <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Trusted by</p>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-300">
        {brands.map(b => <li key={b}>{b}</li>)}
      </ul>
    </section>
  );
}
