// src/components/layout/Footer.tsx
export default function Footer() {
  return (
    <footer className="mt-24 border-t border-zinc-800/70 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-zinc-400">
          © {new Date().getFullYear()} MPM Studios. All rights reserved.
        </p>
        <nav className="text-sm text-zinc-400">
          <a href="#work" className="hover:text-white">Work</a>
          <span className="mx-3 text-zinc-700">•</span>
          <a href="#services" className="hover:text-white">Services</a>
          <span className="mx-3 text-zinc-700">•</span>
          <a href="#contact" className="hover:text-white">Contact</a>
        </nav>
      </div>
    </footer>
  );
}
