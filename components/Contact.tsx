import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "./ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

function Contact() {
  return (
    <section
      id="contact"
      className=" relative overflow-hidden bg-[#1B1815] text-primary-foreground"
    >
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

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={"mailto:mrdalecabarle@gmail.com"}
            className={`w-full sm:flex-1 py-4 sm:py-6 ${buttonVariants({ variant: "default" })}`}
          >
            Start a conversation
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </Link>

          <Link
            href={"https://github.com/DCDev04"}
            target="_"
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
    </section>
  );
}

export default Contact;
