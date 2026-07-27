import { ArrowUpRight } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import CodeWindow from "./CodeBlock";

export default function HomeSection() {
  return (
    <div className="py-16 bg-[#1B1815] text-primary-foreground ">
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
          <p className="w-3/4">
            I&apos;m Dale, a full stack developer who enjoys turning complex
            problems into simple, thoughtful, and useful experiences. I care
            about the details behind the interface, the people using it, and the
            problem we&apos;re trying to solve.
          </p>
          <div className="space-x-4">
            <Button className="text-primary-foreground py-6 px-4">
              Start a conversation
              <ArrowUpRight />
            </Button>

            <Button variant={"secondary"} className=" py-6 px-4">
              Github
            </Button>
            <Button variant={"secondary"} className=" py-6 px-4">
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
