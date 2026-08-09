import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Protech Academy — Learn Skills That Matter",
  description:
    "Protech Academy — computer, fashion and skill courses in Belagavi since 1995. 85+ courses, expert trainers, placement support.",
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f3f8fb]">
      {/* ── LIGHT NAV (0-4%) ── */}
      <header className="flex items-center justify-between bg-[#f3f5f4] px-6 py-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#033442] text-base font-black text-white">
            P
          </span>
          <span className="text-base font-bold tracking-wide text-[#033442]">Protech</span>
        </div>
        <div className="flex flex-col gap-[4px] md:hidden">
          <span className="block h-[2px] w-5 bg-[#033442]/80" />
          <span className="block h-[2px] w-5 bg-[#033442]/80" />
          <span className="block h-[2px] w-5 bg-[#033442]/80" />
        </div>
        <nav className="hidden items-center gap-6 text-sm font-medium text-[#3d5459] md:flex">
          <a href="#courses" className="hover:text-[#f8851a]">Courses</a>
          <a href="#why" className="hover:text-[#f8851a]">Why Us</a>
          <a href="#contact" className="hover:text-[#f8851a]">Contact</a>
        </nav>
        <a
          href="#contact"
          className="hidden rounded-full bg-[#f8851a] px-5 py-2 text-sm font-bold text-white shadow-md shadow-[#f8851a]/30 transition hover:bg-[#e07a12] md:block"
        >
          Get a Quote
        </a>
      </header>

      {/* ── DARK TEAL HERO (4-30%) ── */}
      <section className="relative overflow-hidden bg-[#033442] px-6 pb-10 pt-9 text-center md:pt-14">
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#f8851a]/15 blur-3xl" />
        <div className="relative mx-auto max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#f8851a]/40 bg-[#f8851a]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-[#f8851a]">
            ★ Since 1995 · Belagavi
          </span>
          <h1 className="mt-4 text-2xl font-extrabold leading-tight text-white md:text-5xl">
            Learn Skills That
            <br />
            <span className="text-[#f8851a]">Matter Today</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
            Computer, fashion and communication courses with expert trainers, real projects and
            placement support.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#courses"
              className="rounded-full bg-[#f8851a] px-8 py-3 text-sm font-bold text-white shadow-lg shadow-[#f8851a]/30 transition hover:bg-[#e07a12]"
            >
              Browse Courses
            </a>
            <a
              href="#why"
              className="rounded-full border border-white/30 px-8 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Why Protech?
            </a>
          </div>
        </div>
      </section>

      {/* ── WHITE FEATURES (32-60%) ── */}
      <section id="why" className="bg-white px-6 py-10 md:py-14">
        <div className="mx-auto max-w-4xl">
          <div className="mx-auto max-w-xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#f8851a]">Why Protech</p>
            <h2 className="mt-2 text-xl font-extrabold text-[#033442] md:text-3xl">
              Everything You Need to Grow
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5a7075]">
              30 years of experience, hands-on training and a promise that every student leaves
              job-ready.
            </p>
          </div>

          <div className="mt-7 grid gap-3 md:grid-cols-3">
            {[
              { icon: "🎯", title: "Career-Focused", desc: "Courses built around real job roles and demand." },
              { icon: "👨‍🏫", title: "Expert Trainers", desc: "Learn from professionals with decades of experience." },
              { icon: "🤝", title: "Placement Support", desc: "Dedicated help with interviews, resumes and hiring." },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl border border-[#e3edf0] bg-[#f8fbfc] p-4 transition hover:border-[#f8851a]/40 hover:shadow-md">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f8851a]/10 text-lg">
                  {f.icon}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#033442]">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5a7075]">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DARK BAND (62-70%) ── */}
      <section className="bg-[#033442] px-6 py-9 text-center">
        <div className="mx-auto max-w-2xl">
          <p className="text-base font-semibold italic text-white/90 md:text-xl">
            “Education is the most powerful weapon you can use to change the world.”
          </p>
          <p className="mt-2 text-sm font-medium text-[#f8851a]">— Protech Academy, Est. 1995</p>
        </div>
      </section>

      {/* ── LIGHT COURSES (72-100%) ── */}
      <section id="courses" className="bg-[#f3f8fb] px-6 pb-10 pt-10 md:py-14">
        <div className="mx-auto max-w-3xl">
          <div className="mx-auto max-w-xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#f8851a]">Popular Courses</p>
            <h2 className="mt-2 text-xl font-extrabold text-[#033442] md:text-3xl">
              Start Your Journey Today
            </h2>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {[
              { title: "Full-Stack Web Development", meta: "6 months · Job-ready", tag: "IT" },
              { title: "Fashion Design & Stitching", meta: "4 months · Certification", tag: "Fashion" },
              { title: "Spoken English", meta: "3 months · Fluency", tag: "English" },
              { title: "Digital Marketing", meta: "3 months · Practical", tag: "IT" },
            ].map((c) => (
              <div key={c.title} className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm transition hover:shadow-md">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#f8851a]">{c.tag}</span>
                  <h3 className="mt-0.5 text-sm font-bold text-[#033442] md:text-base">{c.title}</h3>
                  <p className="mt-0.5 text-xs text-[#5a7075]">{c.meta}</p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f8851a]/10 text-[#f8851a]">
                  →
                </span>
              </div>
            ))}
          </div>

          {/* footer */}
          <footer id="contact" className="mt-8 border-t border-[#dbe7ea] pt-5">
            <div className="flex flex-col items-center justify-between gap-3 text-center md:flex-row md:text-left">
              <div>
                <p className="text-sm font-bold text-[#033442]">Protech Academy · Belagavi, Karnataka</p>
                <p className="mt-0.5 text-xs text-[#5a7075]">+91 90198 59543 · protechinfo21@gmail.com</p>
              </div>
              <a
                href="#top"
                className="rounded-full bg-[#f8851a] px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-[#f8851a]/30 transition hover:bg-[#e07a12]"
              >
                Get a Free Quote
              </a>
            </div>
            <p className="mt-4 text-center text-[11px] text-[#9db2b6]">
              © {new Date().getFullYear()} Protech Academy. All rights reserved.
            </p>
          </footer>
        </div>
      </section>
    </main>
  );
}
