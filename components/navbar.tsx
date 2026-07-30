"use client";

import logo from "@/asset/logo.svg";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import NavDrawer from "./NavDrawer";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Tech Stack", href: "#techstack" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    window.history.replaceState(null, "", `#${id}`);
  };

  const style = cn(
    `
    relative text-sm font-medium transition-colors
    after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0
    after:transition-all after:duration-300
    hover:after:w-full
  `,
    isScrolled
      ? "text-foreground after:bg-primary after:bg-foreground"
      : "text-primary-foreground/80 hover:text-primary-foreground/100 after:bg-primary-foreground",
  );
  const logoStyle = isScrolled ? "" : "text-primary-foreground";
  return (
    <div
      className={`sticky top-0 z-50 transition-colors duration-300 ${isScrolled ? "bg-[#FAF7F2] backdrop-blur-md border-b" : "bg-[#1B1815]"}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[40px_40px] animate-[rain_50s_linear_infinite]" />
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className="flex justify-between mx-auto py-6">
          <Link
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("hero");
            }}
            className="flex items-center space-x-4"
          >
            <Image
              src={logo}
              alt="my logo"
              className="w-8 h-auto  border border-background/5 rounded"
              priority
            />

            <h1 className={`text-sm font-medium ${logoStyle}`}>Dale Cabarle</h1>
          </Link>

          <ul className="hidden md:flex items-center space-x-8">
            {navItems.map((nav) => (
              <li key={nav.href}>
                <Link
                  href={nav.href}
                  className={style}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(nav.href.slice(1));
                  }}
                >
                  {nav.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex md:hidden">
            <NavDrawer
              isScrolled={isScrolled}
              navItems={navItems}
              scrollTo={scrollTo}
            />
          </div>
        </nav>
      </div>
    </div>
  );
}
