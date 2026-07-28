import { ArrowUpRight } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import CodeWindow from "./CodeBlock";

export default function HomeSection() {
  return (
    <div className="pt-16 pb-32 bg-[#1B1815] text-primary-foreground">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[40px_40px] animate-[rain_50s_linear_infinite]" />
      <div className="w-3/5 mx-auto flex justify-between space-x-8">
        <div className="space-y-8 max-w-150">
          <Badge
            className="py-4 px-2 border-primary/10 tracking-widest flex items-center text-primary"
            variant={"outline"}
          >
            <span className="relative flex size-4 items-center justify-center rounded-full bg-primary/20">
              <span className="size-2 rounded-full bg-primary" />
            </span>
            Full Stack Developer - Web Applications
          </Badge>
          <h1 className="text-6xl font-bold">
            I turn ideas into useful digital {""}
            <span className="text-primary">experiences.</span>
          </h1>
          <p className="w-3/4 text-lg text-primary-foreground/80">
            I&apos;m Dale, a full stack developer who enjoys turning complex
            problems into simple, thoughtful, and useful experiences. I care
            about the details behind the interface, the people using it, and the
            problem we&apos;re trying to solve.
          </p>
          <div className="space-x-4">
            <Button size="lg" className="text-primary-foreground py-6 px-8">
              Start a conversation
              <ArrowUpRight />
            </Button>
            <Button
              size="lg"
              variant={"outline"}
              className="py-6 px-8 text-primary-foreground border border-border bg-transparent"
            >
              Github
            </Button>
            <Button
              size="lg"
              variant={"outline"}
              className=" py-6 px-8 text-primary-foreground border border-border bg-transparent "
            >
              LinkedIn
            </Button>
          </div>
        </div>
        <div className="flex items-center">
          <CodeWindow />
        </div>
      </div>
    </div>
  );
}
