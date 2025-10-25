import SectionHeader from "@/components/SectionHeader";

const items = [
  { quote: "Clean, consistent images that lifted our whole brand presence.", name: "Priya N.", org: "Orbit Tech" },
  { quote: "Fast, calm on set, and the edits were on point.", name: "Ravi S.", org: "Acme Foods" },
  { quote: "Editorial feel without the fuss—exactly what we needed.", name: "Meera K.", org: "Daily Journal" },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section overflow-x-clip">
      <SectionHeader eyebrow="Testimonials" title="What clients say" />
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:p-6">
        <ul className="space-y-6 md:space-y-8">
          {items.map((t, i) => (
            <li key={i} className="text-zinc-300">
              <p className="text-lg italic">“{t.quote}”</p>
              <p className="mt-2 text-sm text-zinc-400">— {t.name}, {t.org}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}