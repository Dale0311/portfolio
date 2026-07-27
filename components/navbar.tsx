"use client";

import logo from "@/asset/logowname.svg";
import Image from "next/image";
import { Button } from "./ui/button";
import Link from "next/link";
export default function Navbar() {
  const style = `relative font-medium text-muted-foreground transition-colors hover:text-primary
          after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0
          after:bg-foreground after:transition-all after:duration-300
          hover:after:w-full`;
  return (
    <div className="border bg-transparent sticky top-0 z-50">
      <div className="md:w-3/4 lg:w-1/2 mx-auto">
        <nav className="flex justify-between mx-auto border py-4">
          <Image src={logo} alt="my logo" className="w-40 h-auto" priority />
          <ul className="flex items-center space-x-8 text-primary/60">
            <li>
              <Link href="#" className={style}>
                Home
              </Link>
            </li>
            <li>
              <Link href="#" className={style}>
                About
              </Link>
            </li>
            <li>
              <Link href="#" className={style}>
                Project
              </Link>
            </li>
            <li>
              <Link href="#" className={style}>
                Tech Stack
              </Link>
            </li>
            <li>
              <Button>Contact</Button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
