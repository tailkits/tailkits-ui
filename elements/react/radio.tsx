import * as React from "react";
import { cn } from "@/lib/utils";

/** A 16px ring, the ink when chosen. */
export function Radio({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type="radio"
      className={cn(
        "size-4 shrink-0 cursor-pointer appearance-none rounded-full bg-card shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] outline-offset-2 outline-ring checked:border-[5px] checked:border-primary checked:bg-primary-foreground checked:shadow-none focus-visible:outline-2 disabled:cursor-not-allowed",
        className,
      )}
      {...props}
    />
  );
}

/** The row a radio sits in: the ring, then its words. */
export function RadioLabel({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      className={cn("flex cursor-pointer items-start gap-2.5 text-sm/5 font-medium text-foreground has-disabled:cursor-not-allowed has-disabled:opacity-45", className)}
      {...props}
    />
  );
}

/** A choice as a card: put a Radio, the words and an end (a price) inside. The frame turns to ink when it is chosen. */
export function RadioCard({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-start gap-3 rounded-[calc(var(--radius)*1.6)] bg-card p-4 shadow-[inset_0_0_0_1px_var(--border)] outline-offset-2 outline-ring has-checked:shadow-[inset_0_0_0_1.5px_var(--foreground)] has-focus-visible:outline-2 has-disabled:cursor-not-allowed has-disabled:opacity-45 [&_input]:outline-none",
        className,
      )}
      {...props}
    />
  );
}
