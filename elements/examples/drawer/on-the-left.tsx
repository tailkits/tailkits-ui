import { Button } from "@/components/tailkits/ui/button";
import {
  Drawer,
  DrawerActions,
  DrawerBody,
  DrawerHeader,
  DrawerTitle,
} from "@/components/tailkits/ui/drawer";

export function DrawerOnTheLeft() {
  return (
    <>
      <Button variant="secondary" data-opens="drawer-menu">
        Open on the left
      </Button>
      <Drawer id="drawer-menu" side="left" className="max-w-70">
        <DrawerHeader>
          <DrawerTitle>Menu</DrawerTitle>
        </DrawerHeader>
        <DrawerBody className="gap-0.5 px-3">
          <a
            href="#"
            className="rounded-(--radius) px-3 py-2.5 text-sm/5 font-medium text-foreground no-underline hover:bg-foreground/7"
          >
            Sections
          </a>
          <a
            href="#"
            className="rounded-(--radius) px-3 py-2.5 text-sm/5 font-medium text-tk-nav-ink no-underline hover:bg-foreground/7 hover:text-foreground"
          >
            Templates
          </a>
          <a
            href="#"
            className="rounded-(--radius) px-3 py-2.5 text-sm/5 font-medium text-tk-nav-ink no-underline hover:bg-foreground/7 hover:text-foreground"
          >
            Pricing
          </a>
        </DrawerBody>
        <DrawerActions>
          <Button className="flex-auto" data-closes="">
            Get started
          </Button>
        </DrawerActions>
      </Drawer>
    </>
  );
}
