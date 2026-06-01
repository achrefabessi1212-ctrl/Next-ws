import Image from "next/image";
import React from "react";

const skills = [
  "Next.js",
  "React",
  "TypeScript",
  "TailwindCSS",
  "UI/UX",
  "Performance",
];

const featuredProjects = [
  {
    title: "Portfolio Starter",
    description: "A responsive Next.js portfolio with clean sections.",
    imageSrc: "/window.svg",
    href: "/Projects",
  },
  {
    title: "Next.js Landing Page",
    description: "Marketing layout with accessible UI and smooth styling.",
    imageSrc: "/next.svg",
    href: "/Projects",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 md:px-6">
      <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-indigo-500/10 via-violet-500/10 to-transparent">
        <div className="grid gap-8 p-7 md:grid-cols-[1.2fr_0.8fr] md:p-10">
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-primary">
                Software Developer
              </p>
              <h1 className="text-4xl font-heading tracking-tight md:text-5xl">
                Hi, I’m <span className="text-primary">Your Name</span>
              </h1>
              <p className="max-w-xl text-muted-foreground">
                I build fast, accessible websites and web apps with Next.js and
                modern UI patterns.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="/Projects"
                className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
              >
                View projects
              </a>
              <a
                href="/Contact"
                className="inline-flex items-center justify-center rounded-full border bg-background px-5 py-2.5 text-sm font-semibold transition hover:bg-muted/40"
              >
                Contact me
              </a>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {skills.map((s) => (
                <span
                  key={s}
                  className="rounded-full border bg-muted/30 px-3 py-1 text-xs text-muted-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-r from-indigo-500/20 via-violet-500/20 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border bg-background/60 p-5">
              <div className="relative aspect-square w-full max-w-[260px] mx-auto">
                <Image
                  src="/file.svg"
                  alt="Profile"
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 260px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12 space-y-3">
        <h2 className="text-2xl font-semibold">Featured projects</h2>
        <p className="text-muted-foreground">
          A quick look at some selected work.
        </p>
      </section>

      <section className="mt-6 grid gap-6 md:grid-cols-2">
        {featuredProjects.map((p) => (
          <article
            key={p.title}
            className="group rounded-2xl border bg-background/60 p-6 transition hover:-translate-y-0.5 hover:shadow"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border bg-muted/20">
              <Image
                src={p.imageSrc}
                alt={p.title}
                fill
                className="object-contain p-5 transition-transform duration-300 group-hover:scale-[1.03]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <h3 className="mt-5 text-xl font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {p.description}
            </p>

            <a
              href={p.href}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Explore <span aria-hidden>→</span>
            </a>
          </article>
        ))}
      </section>

      <section className="mt-12 rounded-2xl border bg-muted/20 p-6 md:p-8">
        <h2 className="text-2xl font-semibold">Let’s build something great</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          If you have a project in mind, I’m happy to help with design
          implementation, performance improvements, and production-ready
          development.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href="/Contact"
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            Get in touch
          </a>
          <a
            href="/About"
            className="inline-flex items-center justify-center rounded-full border bg-background px-5 py-2.5 text-sm font-semibold transition hover:bg-muted/40"
          >
            Learn about me
          </a>
        </div>
      </section>
    </main>
  );
}
