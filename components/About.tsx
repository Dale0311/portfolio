export function About() {
  return (
    <section id="about" className="scroll-mt-25">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
        {/* Section heading */}
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            About
          </p>

          <h2 className="mt-5 max-w-md text-3xl font-semibold tracking-tight sm:text-4xl">
            I build software with the bigger picture in mind.
          </h2>
        </div>

        {/* About content */}
        <div className="max-w-2xl space-y-6 text-base leading-7 text-muted-foreground">
          <p>
            I enjoy turning ideas and real-world problems into practical
            software. For me, development isn&apos;t just about writing
            code—it&apos;s about understanding what needs to be solved and
            finding a simple, useful way to solve it.
          </p>

          <p>
            My experience spans React and TypeScript on the frontend, Next.js
            and Node.js across the stack, and PostgreSQL and Supabase for data
            and backend services. I enjoy exploring the full picture of a
            product, from how it feels to use to how it works behind the scenes.
          </p>

          <p>
            I&apos;m especially interested in building systems that are easy to
            understand and improve: reusable components, thoughtful
            architecture, clear interfaces, and workflows that make development
            more efficient.
          </p>
        </div>
      </div>
    </section>
  );
}
