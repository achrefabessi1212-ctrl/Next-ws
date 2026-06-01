import Image from "next/image";
import React from "react";

type Project = {
  title: string;
  description: string;
  tags: string[];
  href: string;
  imageSrc: string;
};

const projects: Project[] = [
  {
    title: "Portfolio Starter",
    description: "A clean Next.js portfolio template with responsive sections.",
    tags: ["Next.js", "TailwindCSS"],
    href: "/Contact",
    imageSrc: "/window.svg",
  },
  {
    title: "E-commerce Dashboard",
    description: "Admin UI concept with charts, tables, and filtering.",
    tags: ["React", "UI/UX"],
    href: "/Contact",
    imageSrc: "/globe.svg",
  },
  {
    title: "Next.js Landing Page",
    description:
      "Marketing site layout with hero, features, and call-to-actions.",
    tags: ["Next.js", "Accessibility"],
    href: "/Contact",
    imageSrc: "/next.svg",
  },
];

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 md:px-6">
      <section className="space-y-3">
        <h1 className="text-4xl font-heading tracking-tight">Projects</h1>
        <p className="max-w-2xl text-muted-foreground">
          Selected work showcasing UI development, performance awareness, and
          solid engineering.
        </p>
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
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
                priority={false}
              />
            </div>

            <h2 className="mt-5 text-xl font-semibold">{p.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {p.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border bg-muted/30 px-3 py-1 text-xs text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6">
              <a
                href={p.href}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
              >
                Ask about this project <span aria-hidden>→</span>
              </a>
            </div>
          </article>
        ))}
      </section>

      <section className="mt-10 rounded-2xl border bg-muted/20 p-6">
        <h2 className="text-xl font-semibold">Want to see more?</h2>
        <p className="mt-3 text-muted-foreground">
          Reach out and I’ll share additional case studies and links.
        </p>
        <div className="mt-5">
          <a
            href="/Contact"
            className="inline-flex items-center justify-center rounded-full border bg-background px-5 py-2 text-sm font-semibold transition hover:bg-muted/40"
          >
            Contact me
          </a>
        </div>
      </section>
    </main>
  );
}
