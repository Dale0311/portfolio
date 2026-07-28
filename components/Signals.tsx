const signals = [
  {
    label: "full.stack",
    title: "Full-stack development",
    description:
      "Building modern web applications across the frontend, backend, and database.",
  },
  {
    label: "problem.solver",
    title: "Solution-focused",
    description:
      "Turning real-world requirements into simple, maintainable software solutions.",
  },
  {
    label: "product.minded",
    title: "Built for people",
    description:
      "Creating interfaces that are clear, accessible, and easy to use.",
  },
  {
    label: "ai.assisted",
    title: "AI-assisted workflow",
    description:
      "Using AI tools thoughtfully to explore ideas, accelerate development, and improve workflows.",
  },
];

function Signals() {
  return (
    <section className="space-y-10">
      <div className="max-w-2xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          Built with purpose
        </p>

        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          I build practical software, focused on solving real problems.
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {signals.map((signal) => (
          <article
            key={signal.label}
            className="rounded-2xl border bg-card p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/30 hover:shadow-md"
          >
            <div className="space-y-5">
              <p className="font-mono text-xs text-primary">{signal.label}</p>

              <div className="space-y-2">
                <h3 className="font-semibold tracking-tight">{signal.title}</h3>

                <p className="text-sm leading-6 text-muted-foreground">
                  {signal.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Signals;
