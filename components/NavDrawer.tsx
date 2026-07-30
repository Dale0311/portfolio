"use client";

import * as React from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Tech Stack", href: "#techstack" },
  { label: "Contact", href: "#contact" },
];

function NavDrawer({ isScrolled }: { isScrolled: boolean }) {
  const [open, setOpen] = React.useState(false);

  return (
    <Drawer open={open} onOpenChange={setOpen} swipeDirection="right">
      <DrawerTrigger
        render={
          <Button
            variant="outline"
            size="icon-lg"
            className={`border-border bg-transparent ${
              !isScrolled && "text-primary-foreground"
            }`}
          >
            <Menu className="size-5" />
          </Button>
        }
      />

      <DrawerContent className="flex h-full max-w-sm flex-col">
        <DrawerHeader className="border-b">
          <DrawerTitle className="flex items-center justify-between my-4">
            <span className="text-xl font-semibold">Menu</span>

            <DrawerClose
              render={
                <Button variant="outline" size="icon-lg">
                  <X className="size-5" />
                </Button>
              }
            />
          </DrawerTitle>
        </DrawerHeader>

        <nav className="flex flex-1 flex-col px-4 py-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-4 text-lg font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </DrawerContent>
    </Drawer>
  );
}

export default NavDrawer;
