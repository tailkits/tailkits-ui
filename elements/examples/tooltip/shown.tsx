import { Copy, Search } from "lucide-react";
import { Button } from "@/components/tailkits/ui/button";
import { Tooltip } from "@/components/tailkits/ui/tooltip";

export function TooltipShown() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-x-28 gap-y-14 pt-10">
      <Tooltip id="tooltip-shown-copy" text="Copy" open>
        <Button variant="secondary" size="icon" aria-label="Copy">
          <Copy />
        </Button>
      </Tooltip>
      <Tooltip id="tooltip-shown-search" text="Search" shortcut="⌘K" open>
        <Button variant="secondary" size="icon" aria-label="Search">
          <Search />
        </Button>
      </Tooltip>
      <Tooltip id="tooltip-shown-plan" text="Only an owner can change the plan" open>
        <Button variant="secondary" aria-disabled="true">
          Change plan
        </Button>
      </Tooltip>
    </div>
  );
}
