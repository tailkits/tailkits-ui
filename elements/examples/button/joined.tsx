import { ChevronDown, ChevronLeft, ChevronRight, Copy } from "lucide-react";
import { Button, ButtonGroup } from "@/components/tailkits/ui/button";

export function ButtonJoined() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <ButtonGroup aria-label="Pages">
        <Button variant="secondary">
          <ChevronLeft />
          Previous
        </Button>
        <Button variant="secondary">
          Next
          <ChevronRight />
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Copy">
        <Button variant="secondary">
          <Copy />
          Copy HTML
        </Button>
        <Button variant="secondary" size="icon" aria-label="Copy as">
          <ChevronDown />
        </Button>
      </ButtonGroup>
      <ButtonGroup variant="solid" aria-label="Publish">
        <Button>Publish</Button>
        <Button size="icon" aria-label="More ways to publish">
          <ChevronDown />
        </Button>
      </ButtonGroup>
    </div>
  );
}
