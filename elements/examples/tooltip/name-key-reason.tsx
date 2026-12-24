import { Copy, Search } from "lucide-react";
import { Button } from "@/components/tailkits/ui/button";
import { Tooltip } from "@/components/tailkits/ui/tooltip";

export function TooltipNameKeyReason() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <Tooltip id="tooltip-copy" text="Copy">
        <Button variant="secondary" size="icon" aria-label="Copy">
          <Copy />
        </Button>
      </Tooltip>
      <Tooltip id="tooltip-search" text="Search" shortcut="⌘K">
        <Button variant="secondary" size="icon" aria-label="Search">
          <Search />
        </Button>
      </Tooltip>
      <Tooltip id="tooltip-plan" text="Only an owner can change the plan">
        <Button
          variant="secondary"
          aria-disabled="true"
          className="pointer-events-auto cursor-not-allowed"
        >
          Change plan
        </Button>
      </Tooltip>
    </div>
  );
}
