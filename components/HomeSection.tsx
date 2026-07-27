import { ArrowUpRight } from "lucide-react";
import CodeBlockDefault from "./shadcn-space/code-block/code-block-01";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

export default function HomeSection() {
  return (
    <div className="py-4 mt-16 ">
      <div className="w-3/5 mx-auto flex justify-between space-x-8">
        <div className="space-y-8">
          <Badge
            className="py-4 px-2 border-primary flex items-center"
            variant={"outline"}
          >
            <span className="relative flex size-4 items-center justify-center rounded-full bg-primary/20">
              <span className="size-2 rounded-full bg-primary" />
            </span>
            Full Stack Developer - Web Applications
          </Badge>
          <h1 className="text-6xl font-bold">
            I turn ideas into useful digital {""}
            <span className="text-primary/80">experiences.</span>
          </h1>
          <p className="text-primary w-3/4">
            I&apos;m Dale, a full stack developer who enjoys turning complex
            problems into simple, thoughtful, and useful experiences. I care
            about the details behind the interface, the people using it, and the
            problem we&apos;re trying to solve.
          </p>
          <div className="space-x-4">
            <Button className="text-primary-foreground rounded-sm py-6 px-4">
              Start a conversation
              <ArrowUpRight />
            </Button>

            <Button variant={"secondary"} className="rounded-sm py-6 px-4">
              Github
            </Button>
            <Button variant={"secondary"} className="rounded-sm py-6 px-4">
              LinkedIn
            </Button>
          </div>
        </div>
        <div className="flex items-center">
          <CodeBlockDefault />
        </div>
      </div>
    </div>
  );
}
