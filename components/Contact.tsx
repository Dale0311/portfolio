import { ArrowUpRight } from "lucide-react";
import { Button } from "./ui/button";

function Contact() {
  return (
    <section className="relative overflow-hidden bg-[#1B1815] text-primary-foreground">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[40px_40px] animate-[rain_50s_linear_infinite]" />

      <div className="relative mx-auto flex min-h-[480px] max-w-6xl flex-col items-center justify-center px-6 py-24 space-y-8 text-center">
        {/* Label */}
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          Contact
        </p>

        {/* Heading */}
        <h2 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          Let&apos;s build something useful.
        </h2>

        {/* Description */}
        <p className="mt-6 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">
          Open to conversations about web development, full-stack applications,
          and practical solutions.
        </p>

        {/* Actions */}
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
    </section>
  );
}

export default Contact;
