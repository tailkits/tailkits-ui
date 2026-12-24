import { Spinner } from "@/components/tailkits/ui/spinner";

export function SpinnerInLine() {
  return (
    <p className="flex items-center gap-2 text-sm/5 text-muted-foreground">
      <Spinner className="size-4 text-foreground" label="Checking" />
      Checking the address
    </p>
  );
}
