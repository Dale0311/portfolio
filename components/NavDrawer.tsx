"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Menu, X } from "lucide-react";

function NavDrawer() {
  const [open, setOpen] = React.useState(false);

  return (
    <Drawer open={open} onOpenChange={setOpen} swipeDirection="right">
      <DrawerTrigger
        render={
          <Button
            variant="outline"
            size={"icon-lg"}
            className={"text-foreground border border-border bg-transparent"}
          >
            <Menu />
          </Button>
        }
      />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle className={"flex items-center justify-between"}>
            <span className="text-xl">Menu</span>
            <DrawerClose
              render={
                <Button variant="outline" size={"icon-lg"}>
                  <X />
                </Button>
              }
            />
          </DrawerTitle>
          <DrawerDescription>
            We&apos;ll prepare your order as soon as possible.
          </DrawerDescription>
        </DrawerHeader>
        <div className="flex-1 scroll-fade overflow-y-auto p-4">
          <p>Hello world1</p>
        </div>
        <DrawerFooter>
          <Button>Confirm Delivery Time</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export default NavDrawer;
