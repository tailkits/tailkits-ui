import { Button } from "@/components/tailkits/ui/button";
import { Spinner } from "@/components/tailkits/ui/spinner";

export function SpinnerInButton() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button aria-busy="true">
        <Spinner />
        Saving
      </Button>
      <Button variant="secondary" aria-busy="true">
        <Spinner />
        Loading
      </Button>
    </div>
  );
}
