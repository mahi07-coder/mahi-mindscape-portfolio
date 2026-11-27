import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mahi Naruka — Portfolio" },
      { name: "description", content: "Mahi Naruka: B.Sc. (Hons.) Biotechnology student exploring graphic design, media managing and writing." },
      { property: "og:title", content: "Mahi Naruka — Portfolio" },
      { property: "og:description", content: "Biotechnology, graphic designing, media managing and writing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const interests = ["Biotechnology", "Graphic Designing", "Media Managing", "Writing"];
const nav = [["about", "About"], ["skills", "Skills"], ["projects", "Projects"], ["education", "Education"], ["contact", "Contact"]] as const;
const skills = [
  { group: "Science", items: ["Biotechnology"] },
  { group: "Creative & Media", items: ["Graphic Designing", "Media Managing", "Writing"] },
  { group: "AI Prototyping & Prompting", items: ["ChatGPT", "Google AI Studio", "Lovable"] },
];
const projects = [
  { name: "HerbalVision AI", desc: "An AI-powered project focused on exploring and identifying herbal concepts and insights.", tools: ["ChatGPT", "Google AI Studio"] },
  { name: "Personal Portfolio Website", desc: "A personal portfolio website built using an AI website builder to showcase my profile, interests, and work.", tools: ["Lovable"] },
];

function Heading({ k, t }: { k: string; t: string }) {
  return (
    <div className="mb-10">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">{k}</p>
      <h2 className="mt-2 font-display text-4xl text-foreground sm:text-5xl">{t}</h2>
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b border-border/60 bg-background/85 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4">
          <a href="#home" className="font-display text-xl text-primary">Mahi N.</a>
          <ul className="flex gap-3 overflow-x-auto text-sm text-muted-foreground sm:gap-6">
            {nav.map(([id, l]) => (
              <li key={id} className={id === "skills" || id === "education" ? "hidden sm:block" : ""}>
                <a href={`#${id}`} className="whitespace-nowrap transition-colors hover:text-primary">{l}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-5">
        <section id="home" className="relative py-20 sm:py-32">
          <div aria-hidden className="absolute -right-24 top-10 -z-0 h-72 w-72 rounded-full bg-leaf/60 blur-3xl" />
          <div className="relative">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">Hello, I'm</p>
            <h1 className="mt-3 font-display text-6xl leading-none text-foreground sm:text-8xl">Mahi Naruka</h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              I am a passionate and curious individual who loves to explore and figure things out for myself.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {interests.map((i) => (
                <li key={i} className="rounded-full border border-border bg-card px-4 py-1.5 text-sm text-secondary-foreground">{i}</li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#projects" className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90">View Projects</a>
              <a href="#contact" className="rounded-full border border-primary px-6 py-3 text-sm font-medium text-primary transition hover:bg-primary hover:text-primary-foreground">Contact</a>
            </div>
          </div>
        </section>

        <section id="about" className="py-16">
          <Heading k="About me" t="Curious by nature" />
          <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
            I am Mahi Naruka, a passionate and curious learner who loves to explore and figure things out for myself. I am pursuing a B.Sc. (Hons.) in Biotechnology at JECRC University (2026–2030) and love bridging scientific curiosity with creative expression across graphic designing, media managing, and writing.
          </p>
          <div className="mt-8 max-w-3xl rounded-2xl border-l-4 border-accent bg-secondary p-6">
            <p className="text-sm font-medium uppercase tracking-wider text-accent-foreground">Career goal</p>
            <p className="mt-2 text-secondary-foreground">To keep learning, experimenting, and building meaningful work across science, media, and creative storytelling.</p>
          </div>
        </section>

        <section id="skills" className="py-16">
          <Heading k="Skills" t="What I work with" />
          <div className="grid gap-5 md:grid-cols-3">
            {skills.map((s) => (
              <div key={s.group} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-display text-xl text-primary">{s.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((i) => <li key={i} className="rounded-full bg-muted px-3 py-1 text-sm text-foreground">{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="py-16">
          <Heading k="Projects" t="Things I've made" />
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p, n) => (
              <article key={p.name} className="flex flex-col rounded-2xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:shadow-lg">
                <span className="font-display text-4xl text-leaf">0{n + 1}</span>
                <h3 className="mt-3 font-display text-2xl text-foreground">{p.name}</h3>
                <p className="mt-3 grow text-muted-foreground">{p.desc}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.tools.map((t) => <li key={t} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">{t}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="py-16">
          <Heading k="Education" t="Where I'm learning" />
          <div className="rounded-2xl border border-border bg-card p-7 sm:flex sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h3 className="font-display text-2xl text-foreground">B.Sc. (Hons.) Biotechnology</h3>
              <p className="mt-1 text-muted-foreground">JECRC University</p>
            </div>
            <span className="mt-4 inline-block shrink-0 rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-secondary-foreground sm:mt-0">2026–2030</span>
          </div>
        </section>

        <section id="contact" className="py-16 pb-24">
          <div className="rounded-3xl bg-primary px-7 py-14 text-center text-primary-foreground sm:px-14">
            <h2 className="font-display text-4xl sm:text-5xl">Let's connect</h2>
            <p className="mx-auto mt-4 max-w-md opacity-85">Have an idea, a collaboration, or just want to say hello? Drop me an email.</p>
            <a href="mailto:narukamahi07@gmail.com" className="mt-8 inline-block break-all rounded-full bg-primary-foreground px-6 py-3 font-medium text-primary transition hover:opacity-90">narukamahi07@gmail.com</a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} Mahi Naruka</footer>
    </div>
  );
}
