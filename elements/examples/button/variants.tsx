import { ArrowRight } from "lucide-react";
import { Button, buttonVariants } from "@/components/tailkits/ui/button";

export function ButtonVariants() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>
        Get started
        <ArrowRight />
      </Button>
      <Button variant="secondary">Browse sections</Button>
      <Button variant="ghost">Docs</Button>
      <a href="#" className={buttonVariants({ variant: "link" })}>
        Read the changelog
        <ArrowRight />
      </a>
    </div>
  );
}
