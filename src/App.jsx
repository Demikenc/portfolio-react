import { useState } from "react";

const projects = [
  {
    title: "Weather App",
    desc: "Live weather search (OpenWeather API) with emoji states.",
    link: "https://demikenc.github.io/weather-app/",
    icon: "🌦️",
  },
  // Add more projects as you build them
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b border-zinc-200">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <a href="#" className="text-zinc-900 font-semibold tracking-tight">Chibuike</a>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#work" className="hover:text-od2-green transition-colors">Work</a>
            <a href="#about" className="hover:text-od2-green transition-colors">About</a>
            <a href="#contact" className="hover:text-od2-green transition-colors">Contact</a>
            <a
              href="https://github.com/Demikenc"
              target="_blank"
              className="rounded-full px-3 py-1.5 bg-od2-green text-white hover:opacity-90"
            >
              GitHub
            </a>
          </nav>

          <button
            className="md:hidden rounded-md border px-3 py-2"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden px-4 pb-3">
            <div className="flex flex-col gap-2 text-sm">
              <a href="#work" onClick={()=>setMenuOpen(false)} className="py-2">Work</a>
              <a href="#about" onClick={()=>setMenuOpen(false)} className="py-2">About</a>
              <a href="#contact" onClick={()=>setMenuOpen(false)} className="py-2">Contact</a>
              <a
                href="https://github.com/Demikenc"
                target="_blank"
                onClick={()=>setMenuOpen(false)}
                className="rounded-md px-3 py-2 bg-od2-green text-white text-center mt-2"
              >
                GitHub
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-14 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
              Frontend Developer
            </h1>
            <p className="mt-4 text-zinc-600 leading-relaxed">
              I build clean, fast UIs with React and ship production-ready projects.
              Exploring React Native to deliver Android apps with the same crisp UX.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#work" className="rounded-full bg-od2-green text-white px-5 py-2.5 text-sm hover:opacity-90">
                View Work
              </a>
              <a
                href="https://wa.me/2348063520403"
                target="_blank"
                className="rounded-full border border-zinc-300 px-5 py-2.5 text-sm hover:bg-white"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-soft">
            <div className="aspect-[16/10] rounded-2xl bg-gradient-to-br from-zinc-100 to-white grid place-items-center">
              <span className="text-6xl">🍏</span>
            </div>
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="mx-auto max-w-6xl px-4 pb-16 md:pb-24">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">Selected Work</h2>
          <a
            href="https://github.com/Demikenc"
            target="_blank"
            className="hidden md:inline-block text-sm text-od2-green hover:underline"
          >
            View all on GitHub ↗
          </a>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <a
              key={p.title}
              href={p.link}
              target="_blank"
              className="group bg-white rounded-2xl p-5 border border-zinc-200 hover:shadow-soft transition"
            >
              <div className="h-28 rounded-xl bg-zinc-50 grid place-items-center text-3xl">
                {p.icon || "🧩"}
              </div>
              <div className="mt-4">
                <div className="font-medium">{p.title}</div>
                <div className="text-sm text-zinc-600 mt-1">{p.desc}</div>
                <div className="mt-3 text-sm text-zinc-700 group-hover:text-od2-green group-hover:underline">
                  Open project ↗
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-3xl px-4 pb-16 md:pb-24">
        <h2 className="text-2xl font-semibold tracking-tight">About</h2>
        <p className="mt-4 text-zinc-600 leading-relaxed">
          I focus on production UI: clean layout, fast performance, simple code. Comfortable with React,
          APIs, and deployment (GitHub Pages). Learning React Native for mobile apps (OnePlus 11 test device).
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-3xl px-4 pb-20">
        <h2 className="text-2xl font-semibold tracking-tight">Contact</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href="https://x.com/demikenc"
            target="_blank"
            className="rounded-full border border-zinc-300 px-4 py-2 text-sm hover:bg-white"
          >
            Twitter / X
          </a>
          <a
            href="https://github.com/Demikenc"
            target="_blank"
            className="rounded-full border border-zinc-300 px-4 py-2 text-sm hover:bg-white"
          >
            GitHub
          </a>
          <a
            href="mailto:demikenc@yahoo.com"
            className="rounded-full border border-zinc-300 px-4 py-2 text-sm hover:bg-white"
          >
            Email
          </a>
          <a
            href="https://wa.me/2348063520403"
            target="_blank"
            className="rounded-full border border-zinc-300 px-4 py-2 text-sm hover:bg-white"
          >
            WhatsApp
          </a>
        </div>
      </section>

      <footer className="py-8 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} Chibuike • Built with React + Tailwind
      </footer>
    </div>
  );
}
