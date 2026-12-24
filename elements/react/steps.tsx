import * as React from "react";
import { cn } from "@/lib/utils";

/** Numbered circles on a line: the steps up to `current` in ink, the rest outlined. */
export function Steps({
  count,
  current,
  className,
  ...props
}: Omit<React.ComponentProps<"ol">, "children"> & { count: number; current: number }) {
  return (
    <ol aria-label={`Step ${current} of ${count}`} className={cn("m-0 flex list-none items-center gap-2 p-0", className)} {...props}>
      {Array.from({ length: count }, (_, i) => (
        <li key={i} aria-current={i + 1 === current ? "step" : undefined} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden="true" className="h-px w-6 bg-border sm:w-10" />}
          <span
            className={cn(
              "grid size-7 shrink-0 place-items-center rounded-full text-[13px] leading-none font-semibold tabular-nums",
              i < current ? "bg-primary text-primary-foreground" : "bg-card text-foreground shadow-[inset_0_0_0_1px_var(--border)]",
            )}
          >
            {i + 1}
          </span>
        </li>
      ))}
    </ol>
  );
}
