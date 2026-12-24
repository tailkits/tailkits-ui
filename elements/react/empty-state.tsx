import * as React from "react";
import { cn } from "@/lib/utils";

const variants = {
  dashed: "border border-dashed border-tk-ph-line bg-tk-ph-bg",
  outline: "shadow-[inset_0_0_0_1px_var(--border)]",
};

/** What a list shows when there is nothing in it: a tile, a title, one sentence, what to do next. */
export function EmptyState({ variant = "dashed", className, ...props }: React.ComponentProps<"div"> & { variant?: keyof typeof variants }) {
  return <div className={cn("grid justify-items-center gap-1.5 rounded-[calc(var(--radius)*1.6)] p-6 text-center", variants[variant], className)} {...props} />;
}

export function EmptyStateIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      className={cn("mb-2 grid size-10 place-items-center rounded-[calc(var(--radius)*1.2)] bg-foreground/7 text-foreground [&_svg]:size-[18px]", className)}
      {...props}
    />
  );
}

export function EmptyStateTitle({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-base/6 font-semibold text-foreground", className)} {...props} />;
}

export function EmptyStateText({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("max-w-[30em] text-sm/5 text-muted-foreground", className)} {...props} />;
}

export function EmptyStateActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mt-2 flex flex-wrap justify-center gap-2", className)} {...props} />;
}
