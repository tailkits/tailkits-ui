import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * A stand-in for what is still loading: the muted fill, breathing slowly. Size it with classes
 * (h-3 w-2/3, size-10 rounded-full). It is hidden from screen readers: say "Loading" once on the group around it.
 */
export function Skeleton({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      className={cn("block h-2.5 animate-pulse rounded-[5px] bg-foreground/7 motion-reduce:animate-none dark:bg-foreground/11", className)}
      {...props}
    />
  );
}
