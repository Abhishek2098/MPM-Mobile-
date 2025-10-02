import SectionHeader from "@/components/SectionHeader";

const quotes = [
  { quote: "Clean, consistent images that lifted our whole brand presence.", author: "Priya N., Orbit Tech" },
  { quote: "Fast, calm on set, and the edits were on point.", author: "Ravi S., Acme Foods" },
  { quote: "Editorial feel without the fuss—exactly what we needed.", author: "Meera K., Daily Journal" },
];

export default function Testimonials() {
  return (
<section id="testimonials" className="mx-auto max-w-7xl px-6 sm:px-8 py-10 sm:py-12">
      <SectionHeader eyebrow="Testimonials" title="What clients say" />
      <div className="card p-6 sm:p-8">
        <ul className="grid gap-8 sm:grid-cols-3">
          {quotes.map((q, i) => (
            <li key={i}>
              <p className="text-lg italic text-zinc-100 leading-relaxed">“{q.quote}”</p>
              <p className="mt-3 text-xs text-zinc-500">— {q.author}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
