import { Copy, Plus } from "lucide-react";
import { Button } from "@/components/tailkits/ui/button";

export function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Get started</Button>
      <Button variant="secondary" size="sm">
        Browse sections
      </Button>
      <Button variant="ghost" size="sm">
        Docs
      </Button>
      <Button variant="secondary" size="icon-sm" aria-label="Copy">
        <Copy />
      </Button>
      <Button size="icon-sm" aria-label="Add">
        <Plus />
      </Button>
      <Button variant="secondary" size="icon" aria-label="Copy">
        <Copy />
      </Button>
    </div>
  );
}
