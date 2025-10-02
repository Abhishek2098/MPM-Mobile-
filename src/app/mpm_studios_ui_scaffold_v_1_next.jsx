import React, { useMemo, useState } from "react"

// Minimal single-page scaffold (Cinematic Dark)
// Sections: Navbar, Hero, FeaturedWork, Portfolio (filters stub), Services, Studio, About, Testimonials, Contact, Footer
// Tailwind assumed configured. Replace placeholder images/links with real ones.

const navItems = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "studio", label: "Studio" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
]

export default function CookedPreview() {
  return (
    <main className="min-h-screen bg-[#0B0B0C] text-zinc-100 antialiased">
      <Navbar />
      <Hero />
      <FeaturedWork />
      <Portfolio />
      <Services />
      <Studio />
      <About />
      <Testimonials />
      <CTA />
      <Contact />
      <Footer />
    </main>
  )
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/60 bg-black/40 backdrop-blur supports-[backdrop-filter]:bg-black/40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <a href="#top" className="font-semibold tracking-wide">MPM Studios</a>
        <nav className="hidden gap-6 md:flex">
          {navItems.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="text-sm text-zinc-300 hover:text-white">
              {n.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black hover:bg-zinc-200">Book</a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        {/* Replace with Next/Image + Cloudinary later */}
        <img src="https://picsum.photos/1600/900?blur=2" alt="Hero" className="h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>
      <div className="mx-auto max-w-7xl px-6 py-28 md:py-40">
        <h1 className="max-w-3xl text-4xl leading-tight md:text-6xl">Timeless photography with a cinematic eye.</h1>
        <p className="mt-4 max-w-xl text-zinc-300">Weddings • Portraits • Editorial • Product</p>
        <div className="mt-8 flex gap-3">
          <a href="#contact" className="rounded-xl bg-white px-5 py-3 text-black">Book a Shoot</a>
          <a href="#work" className="rounded-xl border border-zinc-700 px-5 py-3">View Work</a>
        </div>
        <p className="mt-10 text-xs text-zinc-400">Mumbai • 85mm • 2024</p>
      </div>
    </section>
  )
}

function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-10">
      <div className="text-xs uppercase tracking-[0.2em] text-zinc-400">{eyebrow}</div>
      <h2 className="mt-2 text-2xl md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 max-w-2xl text-zinc-300">{subtitle}</p>}
    </div>
  )
}

function FeaturedWork() {
  const imgs = Array.from({ length: 6 }).map((_, i) => `https://picsum.photos/seed/fw${i}/800/1000`)
  return (
    <section id="work" className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeader eyebrow="Featured" title="Selected Work" subtitle="A quick taste. Explore the full portfolio below." />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {imgs.map((src, i) => (
          <img key={i} src={src} alt={`Featured ${i + 1}`} className="aspect-[3/4] w-full rounded-lg object-cover" />
        ))}
      </div>
    </section>
  )
}

function Portfolio() {
  const [filter, setFilter] = useState<string>("All")
  const filters = ["All", "Weddings", "Portraits", "Fashion", "Product", "Studio"]
  const items = useMemo(
    () =>
      Array.from({ length: 12 }).map((_, i) => ({
        src: `https://picsum.photos/seed/p${i}/900/1200`,
        cat: filters[(i % (filters.length - 1)) + 1],
      })),
    []
  )
  const shown = filter === "All" ? items : items.filter((x) => x.cat === filter)

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeader eyebrow="Portfolio" title="Browse by category" />
      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-3 py-1 text-sm ${filter === f ? "border-white bg-white text-black" : "border-zinc-700 text-zinc-300 hover:border-zinc-500"}`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="columns-2 gap-3 md:columns-3">
        {shown.map((it, i) => (
          <img key={i} src={it.src} alt={`${it.cat} ${i + 1}`} className="mb-3 w-full break-inside-avoid rounded-lg" />)
        )}
      </div>
    </section>
  )
}

function Services() {
  const data = [
    { title: "Portraits", price: "from ₹8,000", desc: "60–90 mins • 10 edited photos" },
    { title: "Weddings", price: "from ₹45,000", desc: "Half/Full day • Highlights album" },
    { title: "Fashion / Editorial", price: "custom quote", desc: "Team, styling & rights as needed" },
    { title: "Product", price: "from ₹12,000", desc: "Per‑set pricing • Backgrounds & props" },
  ]
  return (
    <section id="services" className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeader eyebrow="Services" title="What I offer" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {data.map((s) => (
          <div key={s.title} className="rounded-2xl border border-zinc-800 p-5">
            <div className="text-lg font-medium">{s.title}</div>
            <div className="mt-1 text-sm text-amber-300">{s.price}</div>
            <p className="mt-3 text-sm text-zinc-300">{s.desc}</p>
            <a href="#contact" className="mt-5 inline-block rounded-lg border border-zinc-700 px-3 py-2 text-sm hover:border-zinc-500">Inquire</a>
          </div>
        ))}
      </div>
    </section>
  )
}

function Studio() {
  return (
    <section id="studio" className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeader eyebrow="Studio" title="Your space for great photos" subtitle="Fully equipped for portraits, product, and small teams." />
      <div className="grid gap-6 md:grid-cols-2">
        <div className="grid grid-cols-2 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <img key={i} src={`https://picsum.photos/seed/s${i}/800/800`} className="aspect-square w-full rounded-lg object-cover" alt="Studio" />
          ))}
        </div>
        <div className="rounded-2xl border border-zinc-800 p-6">
          <h3 className="text-xl">Equipment</h3>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-zinc-300">
            {[
              "Godox AD600 Pro",
              "85mm f/1.8",
              "50mm f/1.4",
              "Seamless backdrops",
              "Softboxes & flags",
              "Tethering desk",
            ].map((x) => (
              <li key={x} className="rounded-lg border border-zinc-800 px-3 py-2">{x}</li>
            ))}
          </ul>
          <a href="#contact" className="mt-6 inline-block rounded-lg bg-white px-4 py-2 text-black">Check availability</a>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeader eyebrow="About" title="Behind the lens" />
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 text-zinc-300">
          <p>
            I’m MPM—photographer based in Mumbai. I blend natural light with subtle direction to make
            images that feel cinematic and human. Available for studio and on‑location shoots.
          </p>
          <p className="mt-4">Clients include: Brand A, Brand B, Artist C.</p>
        </div>
        <div className="rounded-2xl border border-zinc-800 p-6 text-sm text-zinc-300">
          <p><span className="text-zinc-100">Location:</span> Mumbai, India</p>
          <p className="mt-2"><span className="text-zinc-100">Studio hours:</span> Mon–Sat, 10am–7pm</p>
          <p className="mt-2"><span className="text-zinc-100">Contact:</span> hello@mpmstudios.in</p>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const items = [
    { name: "Anita R.", quote: "Loved the experience—calm direction, stunning results." },
    { name: "Rahul S.", quote: "Professional from start to finish. Will book again." },
    { name: "Sana K.", quote: "Studio setup is perfect for portraits and products." },
  ]
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeader eyebrow="Testimonials" title="What clients say" />
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((t) => (
          <figure key={t.name} className="rounded-2xl border border-zinc-800 p-6">
            <blockquote className="text-zinc-200">“{t.quote}”</blockquote>
            <figcaption className="mt-3 text-sm text-zinc-400">— {t.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="border-y border-zinc-800 bg-zinc-950/60">
      <div className="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between">
        <h3 className="text-2xl">Ready to plan your shoot?</h3>
        <div className="mt-4 flex gap-3 md:mt-0">
          <a href="#contact" className="rounded-xl bg-white px-5 py-3 text-black">Book a Shoot</a>
          <a href="https://wa.me/" target="_blank" className="rounded-xl border border-zinc-700 px-5 py-3">WhatsApp</a>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeader eyebrow="Contact" title="Book your session" subtitle="Tell me a bit about your shoot and I’ll get back within 24 hours." />
      <form className="grid gap-4 md:grid-cols-2">
        <input className="rounded-lg border border-zinc-800 bg-transparent px-4 py-3 outline-none focus:border-zinc-600" placeholder="Name" />
        <input className="rounded-lg border border-zinc-800 bg-transparent px-4 py-3 outline-none focus:border-zinc-600" placeholder="Email" />
        <input className="rounded-lg border border-zinc-800 bg-transparent px-4 py-3 outline-none focus:border-zinc-600" placeholder="Phone" />
        <select className="rounded-lg border border-zinc-800 bg-transparent px-4 py-3 outline-none focus:border-zinc-600">
          <option className="bg-zinc-900">Service</option>
          <option className="bg-zinc-900">Portraits</option>
          <option className="bg-zinc-900">Weddings</option>
          <option className="bg-zinc-900">Fashion / Editorial</option>
          <option className="bg-zinc-900">Product</option>
          <option className="bg-zinc-900">Studio Session</option>
        </select>
        <input className="md:col-span-2 rounded-lg border border-zinc-800 bg-transparent px-4 py-3 outline-none focus:border-zinc-600" placeholder="Preferred date" />
        <textarea className="md:col-span-2 h-32 rounded-lg border border-zinc-800 bg-transparent px-4 py-3 outline-none focus:border-zinc-600" placeholder="Tell me about your shoot" />
        <button className="md:col-span-2 rounded-xl bg-white px-5 py-3 text-black">Send</button>
      </form>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-zinc-800/70">
      <div className="mx-auto max-w-7xl px-6 py-10 text-sm text-zinc-400">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} MPM Studios. All rights reserved.</p>
          <nav className="flex gap-4">
            {navItems.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="hover:text-zinc-200">{n.label}</a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
