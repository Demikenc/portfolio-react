import { useState } from "react";

const projects = [
  {
    title: "Weather App",
    desc: "Live weather search (OpenWeather API) with emoji states.",
    link: "https://demikenc.github.io/weather-app/",
  },
  // Add more as you build
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f5f7ff] text-zinc-900">
      {/* Top bar */}
      <header className="sticky top-0 backdrop-blur bg-white/60 border-b border-zinc-200">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="font-semibold tracking-tight">Chibuike</div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#work" className="hover:opacity-70">Work</a>
            <a href="#about" className="hover:opacity-70">About</a>
            <a href="#contact" className="hover:opacity-70">Contact</a>
            <a
              href="https://github.com/Demikenc"
              target="_blank"
              className="rounded-full px-3 py-1.5 bg-black text-white hover:opacity-90"
            >
              GitHub
            </a>
          </nav>
          <button
            className="md:hidden rounded-md border p-2"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >☰</button>
        </div>
        {menuOpen && (
          <div className="md:hidden px-4 pb-3">
            <div className="flex flex-col gap-2">
              <a href="#work" onClick={()=>setMenuOpen(false)}>Work</a>
              <a href="#about" onClick={()=>setMenuOpen(false)}>About</a>
              <a href="#contact" onClick={()=>setMenuOpen(false)}>Contact</a>
              <a href="https://github.com/Demikenc" target="_blank" onClick={()=>setMenuOpen(false)}
                 className="rounded-md px-3 py-2 bg-black text-white text-center">GitHub</a>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 items-center gap-10">
          <div>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
              Frontend Developer
            </h1>
            <p className="mt-4 text-zinc-600 leading-relaxed">
              I build clean, fast UIs with React. Currently exploring React Native and shipping practical
              projects like dashboards and API-driven apps.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#work" className="rounded-full bg-black text-white px-5 py-2.5 text-sm hover:opacity-90">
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
          <div className="rounded-3xl bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
            <div className="aspect-[16/10] rounded-2xl bg-gradient-to-br from-zinc-100 to-white grid place-items-center">
              <span className="text-5xl">🍏</span>
            </div>
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="mx-auto max-w-6xl px-4 pb-16 md:pb-24">
        <h2 className="text-2xl font-semibold tracking-tight">Selected Work</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <a
              key={p.title}
              href={p.link}
              target="_blank"
              className="group bg-white rounded-2xl p-5 border border-zinc-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition"
            >
              <div className="h-28 rounded-xl bg-zinc-50 grid place-items-center text-3xl">
                🧩
              </div>
              <div className="mt-4">
                <div className="font-medium">{p.title}</div>
                <div className="text-sm text-zinc-600 mt-1">{p.desc}</div>
                <div className="mt-3 text-sm text-zinc-700 group-hover:underline">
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
          I focus on practical, business-ready UIs: clean layouts, fast performance, and simple code.
          Comfortable with React, APIs, and deployment. Learning React Native for Android/iOS.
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
