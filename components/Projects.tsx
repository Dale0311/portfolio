"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "./ui/button";

const projects = [
  {
    number: "01",
    category: ["Next.js", "Full-stack"],
    type: "Content platform",
    title: "A focused space for publishing ideas",
    description:
      "A full-stack blogging platform designed to simplify publishing with structured content, authentication, and a focused writing experience.",
    highlights: [
      {
        label: "Framework",
        value: "Next.js",
      },
      {
        label: "Database",
        value: "PostgreSQL",
      },
      {
        label: "Focus",
        value: "Full-stack architecture",
      },
    ],
  },
  {
    number: "02",
    category: ["React", "TypeScript", "TanStack Query"],
    type: "Web application",
    title: "A faster way to explore complex data",
    description:
      "A responsive Pokémon data explorer designed to make browsing, filtering, and discovering information feel simple and effortless.",
    highlights: [
      {
        label: "Frontend",
        value: "React + TypeScript",
      },
      {
        label: "Data",
        value: "TanStack Query",
      },
      {
        label: "Focus",
        value: "Performance & UX",
      },
    ],
  },
  {
    number: "03",
    category: ["Next.js", "Supabase"],
    type: "Business application",
    title: "Turning repetitive workflows into simple tools",
    description:
      "A practical application that brings authentication, database management, and structured workflows together into one cohesive product.",
    highlights: [
      {
        label: "Frontend",
        value: "Next.js",
      },
      {
        label: "Backend",
        value: "Supabase",
      },
      {
        label: "Focus",
        value: "Workflow design",
      },
    ],
  },
];

function Projects() {
  const [activeProject, setActiveProject] = useState(0);

  const project = projects[activeProject];

  const nextProject = () => {
    setActiveProject((current) =>
      current === projects.length - 1 ? 0 : current + 1,
    );
  };

  const previousProject = () => {
    setActiveProject((current) =>
      current === 0 ? projects.length - 1 : current - 1,
    );
  };

  return (
    <section id="projects" className="scroll-mt-25">
      <div className="mx-auto">
        {/* Section heading */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Selected work
          </p>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            Projects, built around useful problems.
          </h2>

          <p className="mt-4 max-w-xl text-muted-foreground">
            A selection of projects where I explored real problems, built
            practical solutions, and learned along the way.
          </p>
        </div>

        {/* Project showcase */}
        <div className="mt-12 overflow-hidden rounded-3xl bg-[#1B1815] text-primary-foreground">
          <div className="grid min-h-[420px] md:grid-cols-[3fr_2fr]">
            {/* Main project information */}
            <div className="flex min-h-[420px] flex-col justify-between p-8 sm:p-10 lg:p-12">
              <div>
                {/* Project metadata */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-zinc-500">
                    {project.number}
                  </span>

                  <span className="text-zinc-700">/</span>

                  <span className="font-mono text-xs text-zinc-500">
                    {project.type}
                  </span>

                  <div className="ml-2 flex flex-wrap gap-2">
                    {project.category.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-zinc-700 px-3 py-1 font-mono text-xs text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project content */}
                <div className="mt-12 max-w-2xl">
                  <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
                    {project.title}
                  </h3>

                  <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
                    {project.description}
                  </p>

                  <a
                    href="#"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
                  >
                    View project
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>

              {/* Carousel controls */}
              <div className="mt-10 flex items-center justify-between">
                <span className="font-mono text-xs text-zinc-500">
                  {String(activeProject + 1).padStart(2, "0")} /{" "}
                  {String(projects.length).padStart(2, "0")}
                </span>

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    onClick={previousProject}
                    aria-label="Previous project"
                    size="icon-lg"
                    className=" text-primary-foreground border border-border/20 hover:border-border/50 rounded-full bg-transparent hover:bg-transparent"
                  >
                    <ArrowLeft className="size-4" />
                  </Button>

                  <Button
                    type="button"
                    onClick={nextProject}
                    aria-label="Next project"
                    size="icon-lg"
                    className=" text-primary-foreground border border-border/20 hover:border-border/50 rounded-full bg-transparent hover:bg-transparent"
                  >
                    <ArrowRight className="size-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Project highlights */}
            <div className="border-t border-zinc-800 bg-[#262220] p-8 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
              <div className="flex h-full flex-col justify-center">
                {project.highlights.map((highlight, index) => (
                  <div
                    key={highlight.label}
                    className={`py-5 ${
                      index !== project.highlights.length - 1
                        ? "border-b border-primary-foreground/5"
                        : ""
                    }`}
                  >
                    <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                      {highlight.label}
                    </p>

                    <p className="mt-2 text-xl font-semibold tracking-tight text-primary-foreground sm:text-2xl">
                      {highlight.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Project navigation */}
        <div className="mt-6 flex items-center justify-between">
          {/* Carousel indicators */}
          <div className="flex gap-2">
            {projects.map((project, index) => (
              <button
                key={project.title}
                type="button"
                onClick={() => setActiveProject(index)}
                aria-label={`View project ${index + 1}`}
                className={`h-1 rounded-full transition-all duration-300 ${
                  activeProject === index
                    ? "w-8 bg-primary"
                    : "w-2 bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>

          {/* Current project category */}
          <p className="font-mono text-xs text-muted-foreground">
            {project.type}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Projects;
