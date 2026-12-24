import { CircleCheck } from "lucide-react";

export function EmptyStateOneLine() {
  return (
    <p className="flex items-center gap-2 text-sm/5 text-muted-foreground">
      <CircleCheck aria-hidden="true" className="size-[18px] shrink-0 text-tk-good" />
      No new notes. You have read them all.
    </p>
  );
}
