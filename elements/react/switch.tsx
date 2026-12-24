import * as React from "react";
import { cn } from "@/lib/utils";

/** A 44 by 24px switch: a checkbox the browser announces as a switch. Name it with a label or aria-label. */
export function Switch({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type="checkbox"
      role="switch"
      className={cn(
        "relative h-6 w-11 shrink-0 cursor-pointer appearance-none rounded-full bg-foreground/24 outline-offset-2 outline-ring transition-colors before:absolute before:top-[3px] before:left-[3px] before:size-[18px] before:rounded-full before:bg-card before:shadow-[0_1px_2px_rgb(0_0_0/0.2)] before:transition-transform checked:bg-foreground checked:before:translate-x-5 checked:before:bg-primary-foreground focus-visible:outline-2 disabled:cursor-not-allowed disabled:opacity-45 motion-reduce:transition-none motion-reduce:before:transition-none",
        className,
      )}
      {...props}
    />
  );
}

/** A settings row: the words on the left, the switch at the end, a hairline above every row but the first. */
export function SwitchRow({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-center justify-between gap-4 border-t border-border py-3 first:border-t-0 has-disabled:cursor-not-allowed [&:has(:disabled)>span]:opacity-45",
        className,
      )}
      {...props}
    />
  );
}
