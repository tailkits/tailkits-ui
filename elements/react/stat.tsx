import * as React from "react";
import { cn } from "@/lib/utils";

/** A figure with its label, on the small card. */
export function Stat({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("grid content-start gap-2 rounded-[calc(var(--radius)*1.6)] bg-card p-4 shadow-[inset_0_0_0_1px_var(--border)]", className)} {...props} />
  );
}

export function StatLabel({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-sm/5 font-medium text-muted-foreground", className)} {...props} />;
}

export function StatValue({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("font-heading text-[40px] leading-none tracking-[-0.03em] text-foreground lining-nums", className)} {...props} />;
}

/**
 * How the figure moved: an arrow and the amount, then a few words. `direction` turns the arrow;
 * `tone` says whether the move is good news (by default a rise is, a fall is not).
 */
export function StatChange({
  direction,
  tone = direction === "up" ? "good" : "bad",
  value,
  className,
  children,
  ...props
}: React.ComponentProps<"p"> & { direction: "up" | "down"; tone?: "good" | "bad"; value: React.ReactNode }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-1.5 text-sm/5 text-muted-foreground", className)} {...props}>
      <span className={cn("inline-flex items-center gap-0.5 font-medium tabular-nums", tone === "good" ? "text-tk-good" : "text-destructive")}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
          <path d={direction === "up" ? "M12 19V5M6 11l6-6 6 6" : "M12 5v14M6 13l6 6 6-6"} />
        </svg>
        <span className="sr-only">{direction === "up" ? "Up" : "Down"}</span>
        {value}
      </span>
      {children}
    </p>
  );
}
