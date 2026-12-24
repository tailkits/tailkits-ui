import { Button } from "@/components/tailkits/ui/button";
import { Spinner } from "@/components/tailkits/ui/spinner";

export function ButtonStates() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button disabled>Get started</Button>
      <Button variant="secondary" disabled>
        Browse sections
      </Button>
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
