import * as React from "react";
import { cn } from "@/lib/utils";

/** An 18px box with a tick. The class goes to the box's wrapper (mt-px lines it up with 20px text). */
export function Checkbox({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <span className={cn("relative inline-grid size-[18px] shrink-0 place-items-center", className)}>
      <input
        type="checkbox"
        className="peer col-start-1 row-start-1 size-[18px] cursor-pointer appearance-none rounded-[calc(var(--radius)*0.5)] bg-card shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] outline-offset-2 outline-ring checked:bg-primary checked:shadow-none focus-visible:outline-2 disabled:cursor-not-allowed aria-invalid:shadow-[inset_0_0_0_1.5px_var(--destructive)]"
        {...props}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="pointer-events-none col-start-1 row-start-1 size-3 text-primary-foreground opacity-0 peer-checked:opacity-100"
      >
        <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** The row a checkbox sits in: the box, then its words. Fades when the box is switched off. */
export function CheckboxLabel({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      className={cn("flex cursor-pointer items-start gap-2.5 text-sm/5 font-medium text-foreground has-disabled:cursor-not-allowed has-disabled:opacity-45", className)}
      {...props}
    />
  );
}

/** A second, quieter line under the label's words. */
export function CheckboxNote({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("block font-normal text-muted-foreground", className)} {...props} />;
}
