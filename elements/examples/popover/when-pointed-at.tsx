import { Star } from "lucide-react";
import { Avatar } from "@/components/tailkits/ui/avatar";
import { Badge } from "@/components/tailkits/ui/badge";
import { Button } from "@/components/tailkits/ui/button";
import { Popover, PopoverText, PopoverTitle } from "@/components/tailkits/ui/popover";

export function PopoverWhenPointedAt() {
  return (
    <>
      <p className="text-sm/5 text-muted-foreground">
        Made by{" "}
        <a
          href="#"
          data-popover="popover-maker"
          data-hover=""
          className="font-semibold text-foreground underline underline-offset-[3px]"
        >
          Lumen UI
        </a>
      </p>
      <Popover id="popover-maker" aria-label="Lumen UI">
        <div className="flex items-center gap-3">
          <Avatar tone={2} aria-hidden="true">
            LU
          </Avatar>
          <div className="grid min-w-0">
            <PopoverTitle>Lumen UI</PopoverTitle>
            <span className="text-sm/5 text-tk-faint">Maker since 2024</span>
          </div>
          <Button variant="secondary" size="sm" className="ml-auto">
            Follow
          </Button>
        </div>
        <PopoverText>
          Templates and sections for product sites, made by a team of three.
        </PopoverText>
        <div className="flex gap-2">
          <Badge variant="muted" size="sm">
            12 products
          </Badge>
          <Badge variant="muted" size="sm">
            <Star />
            4.9
          </Badge>
        </div>
      </Popover>
    </>
  );
}
