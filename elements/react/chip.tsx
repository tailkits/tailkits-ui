import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * A pill that can be pressed: a checkbox under the hood (type="radio" for pick-one), so it needs no
 * script and its value goes with a form. `count` is the quiet number after the word.
 */
export function Chip({
  className,
  children,
  count,
  type = "checkbox",
  ...props
}: React.ComponentProps<"input"> & { count?: React.ReactNode }) {
  return (
    <label
      className={cn(
        "group inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-card px-2.5 py-1 text-sm/5 font-medium whitespace-nowrap text-muted-foreground shadow-[inset_0_0_0_1px_var(--border)] outline-offset-2 outline-ring hover:text-foreground has-checked:bg-primary has-checked:text-primary-foreground has-checked:shadow-none has-focus-visible:outline-2 has-disabled:cursor-not-allowed has-disabled:opacity-45",
        className,
      )}
    >
      <input type={type} className="sr-only" {...props} />
      {children}
      {count != null && <span className="text-tk-faint tabular-nums group-has-checked:text-primary-foreground/70">{count}</span>}
    </label>
  );
}
