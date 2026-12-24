import { Copy, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/tailkits/ui/button";

export function ButtonWithIcon() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="secondary">
        <Copy />
        Copy code
      </Button>
      <Button>
        <Plus />
        New project
      </Button>
      <Button variant="danger">
        <Trash2 />
        Delete token
      </Button>
    </div>
  );
}
