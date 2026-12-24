import * as React from "react";
import { cn } from "@/lib/utils";

/** An 8px bar. Name it with aria-label or aria-labelledby. */
export function Progress({
  value,
  max = 100,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { value: number; max?: number }) {
  const share = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn("h-2 overflow-hidden rounded-full bg-foreground/11", className)}
      {...props}
    >
      <div className="h-full rounded-full bg-primary transition-[width] motion-reduce:transition-none" style={{ width: `${share}%` }} />
    </div>
  );
}
