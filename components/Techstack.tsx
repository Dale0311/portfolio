const techStack = [
  {
    number: "01",
    title: "Frontend",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
    ],
  },
  {
    number: "02",
    title: "Backend & data",
    technologies: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Supabase",
      "Drizzle ORM",
    ],
  },
  {
    number: "03",
    title: "Tools & workflow",
    technologies: ["Git", "GitHub", "TanStack Query", "Zod", "REST APIs"],
  },
];

function TechStack() {
  return (
    <section id="techstack" className="scroll-mt-25">
      <div className="mx-auto">
        {/* Section heading */}
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Toolkit
          </p>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            A toolkit for turning ideas into working products.
          </h2>
        </div>

        {/* Technology groups */}
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {techStack.map((group) => (
            <div key={group.number}>
              {/* Group heading */}
              <p className="font-mono text-xs text-muted-foreground">
                {group.number} / {group.title}
              </p>

              {/* Technology pills */}
              <div className="mt-5 flex flex-wrap gap-2">
                {group.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-border bg-background px-4 py-2 text-sm transition-colors hover:bg-muted"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStack;
