import React from "react";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 md:px-6">
      <section className="space-y-4">
        <h1 className="text-4xl font-heading tracking-tight">About</h1>
        <p className="max-w-2xl text-muted-foreground">
          I’m Your Name — a software developer focused on building fast,
          accessible web applications. I enjoy turning ideas into clean,
          maintainable code and delivering polished UI/UX.
        </p>
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border bg-background/60 p-6">
          <h2 className="text-xl font-semibold">Skills</h2>
          <ul className="mt-4 space-y-2 text-muted-foreground">
            <li>• Next.js / React</li>
            <li>• TypeScript</li>
            <li>• TailwindCSS</li>
            <li>• Node.js & REST APIs</li>
            <li>• Testing & performance tuning</li>
          </ul>
        </div>

        <div className="rounded-2xl border bg-background/60 p-6">
          <h2 className="text-xl font-semibold">Experience</h2>
          <div className="mt-4 space-y-4">
            <div>
              <p className="font-semibold">Project Engineer</p>
              <p className="text-sm text-muted-foreground">
                Built features end-to-end, improved performance, and
                collaborated with design.
              </p>
            </div>
            <div>
              <p className="font-semibold">Frontend Developer</p>
              <p className="text-sm text-muted-foreground">
                Developed reusable components and ensured accessible, responsive
                interfaces.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10 rounded-2xl border bg-muted/20 p-6">
        <h2 className="text-xl font-semibold">What I’m looking for</h2>
        <p className="mt-3 text-muted-foreground">
          Opportunities where I can contribute to meaningful products, improve
          developer experience, and ship reliable software.
        </p>
      </section>
    </main>
  );
}
