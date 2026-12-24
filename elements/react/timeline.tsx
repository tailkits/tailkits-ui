import * as React from "react";
import { cn } from "@/lib/utils";

export function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return <ol className={cn("m-0 list-none p-0", className)} {...props} />;
}

/**
 * One event: a 32px dot with an icon, and a line down to the next dot.
 * `done` fills the dot with ink; without it the dot is white with a line (what comes next).
 */
export function TimelineItem({
  icon,
  done = false,
  className,
  children,
  ...props
}: React.ComponentProps<"li"> & { icon?: React.ReactNode; done?: boolean }) {
  return (
    <li
      className={cn(
        "relative pb-6 pl-12 before:absolute before:top-9 before:bottom-1 before:left-[15.5px] before:w-px before:bg-border last:pb-0 last:before:hidden",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-0 left-0 grid size-8 place-items-center rounded-full [&_svg]:size-3.5",
          done ? "bg-primary text-primary-foreground" : "bg-card text-foreground shadow-[inset_0_0_0_1px_var(--tk-secondary-line)]",
        )}
      >
        {icon}
      </span>
      {children}
    </li>
  );
}

export function TimelineTime({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("pt-1.5 text-sm/5 text-tk-faint", className)} {...props} />;
}

export function TimelineTitle({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("mt-0.5 text-base/6 font-semibold text-foreground", className)} {...props} />;
}

export function TimelineText({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("mt-0.5 text-sm/5 text-muted-foreground", className)} {...props} />;
}
