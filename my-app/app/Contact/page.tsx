import React from "react";

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 md:px-6">
      <section className="space-y-3">
        <h1 className="text-4xl font-heading tracking-tight">Contact</h1>
        <p className="max-w-2xl text-muted-foreground">
          Have a project in mind? Send me a message and I’ll get back to you.
        </p>
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border bg-background/60 p-6">
          <h2 className="text-xl font-semibold">Send a message</h2>

          <form className="mt-5 space-y-4" method="post">
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                name="name"
                className="w-full rounded-xl border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring/50"
                placeholder="Your name"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="w-full rounded-xl border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring/50"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="w-full resize-none rounded-xl border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring/50"
                placeholder="Tell me about your project..."
                required
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Submit
            </button>
          </form>

          <p className="mt-3 text-xs text-muted-foreground">
            Demo form (no backend wired in this checkpoint).
          </p>
        </div>

        <div className="rounded-2xl border bg-muted/20 p-6">
          <h2 className="text-xl font-semibold">Get in touch</h2>
          <div className="mt-5 space-y-4 text-muted-foreground">
            <div>
              <p className="text-sm font-medium text-foreground">Email</p>
              <p>your.email@example.com</p>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Location</p>
              <p>Your City, Country</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Social</p>
              <div className="flex flex-wrap gap-2">
                <a
                  href="#"
                  className="rounded-full border bg-background px-4 py-2 text-sm font-semibold transition hover:bg-muted/40"
                >
                  GitHub
                </a>
                <a
                  href="#"
                  className="rounded-full border bg-background px-4 py-2 text-sm font-semibold transition hover:bg-muted/40"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border bg-background/60 p-4">
            <p className="text-sm">
              Prefer a quick call? Send your availability and I’ll respond.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
