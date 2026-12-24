import { Trash2 } from "lucide-react";
import { Button } from "@/components/tailkits/ui/button";
import { Tooltip } from "@/components/tailkits/ui/tooltip";

export function TooltipUnder() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <Tooltip id="tooltip-publish" text="Goes live at once" side="bottom">
        <Button>Publish</Button>
      </Tooltip>
      <Tooltip id="tooltip-delete" text="Delete" shortcut="⌫" side="bottom">
        <Button variant="secondary" size="icon" aria-label="Delete">
          <Trash2 />
        </Button>
      </Tooltip>
    </div>
  );
}
