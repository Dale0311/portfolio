import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "./ui/button";
import { Badge } from "./ui/badge";
import CodeWindow from "./CodeBlock";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function HomeSection() {
  return (
    <section className="pt-16 pb-32 bg-[#1B1815] text-primary-foreground">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[40px_40px] animate-[rain_50s_linear_infinite]" />

      <div className="mx-auto w-full max-w-7xl flex flex-col gap-16 lg:flex-row px-4 sm:px-6 lg:px-8">
        <div className="space-y-8 text-center lg:text-left mx-auto space-x-8">
          <div className="flex text-sm justify-center lg:justify-normal">
            <Badge
              className="py-4 px-2 hidden border-primary/10 tracking-widest md:flex items-center text-primary"
              variant={"outline"}
            >
              <span className="relative flex size-4 items-center justify-center rounded-full bg-primary/20">
                <span className="size-2 rounded-full bg-primary" />
              </span>
              <p className="text-xs">Full Stack Developer</p>
            </Badge>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold">
            I turn ideas into useful digital {""}
            <span className="text-primary">experiences.</span>
          </h1>
          <p className="max-w-3xl text-sm sm:text-lg text-primary-foreground/80">
            I&apos;m Dale, a full stack developer who enjoys turning complex
            problems into simple, thoughtful, and useful experiences. I care
            about the details behind the interface, the people using it, and the
            problem we&apos;re trying to solve.
          </p>

          <div className="flex flex-col items-center sm:flex-row gap-4 justify-center">
            <Link
              href={"mailto:mrdalecabarle@gmail.com"}
              className={`w-full sm:flex-1 py-4 sm:py-6 ${buttonVariants({ variant: "default" })}`}
            >
              Start a conversation
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>

            <Link
              href="https://github.com/DCDev04"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "w-full sm:flex-1 py-4 sm:py-6 border-primary-foreground bg-transparent",
              )}
            >
              Github
            </Link>

            <Link
              href={"https://linkedin.com/in/albert-dale-cabarle-451444268"}
              target="_"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "w-full sm:flex-1 py-4 sm:py-6 border-primary-foreground bg-transparent",
              )}
            >
              LinkedIn
            </Link>
          </div>
        </div>
        <div className="hidden md:flex items-center justify-center">
          <CodeWindow />
        </div>
      </div>
    </section>
  );
}
