import * as React from "react";
import { cn } from "@/lib/utils";

const step =
  "inline-flex h-9 items-center gap-2 rounded-(--radius) px-2.5 text-sm/5 font-medium whitespace-nowrap text-tk-nav-ink no-underline outline-offset-2 outline-ring transition-colors hover:bg-foreground/7 hover:text-foreground focus-visible:outline-2 aria-disabled:pointer-events-none aria-disabled:opacity-45 sm:px-3";

function Arrow({ d }: { d: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0">
      <path d={d} />
    </svg>
  );
}

export function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return <nav aria-label="Pages" className={cn("flex flex-wrap items-center gap-0.5 sm:gap-1", className)} {...props} />;
}

/** A page number, 36px. `current` marks the page you are on: ink, and aria-current="page". */
export function PaginationLink({ current = false, className, ...props }: React.ComponentProps<"a"> & { current?: boolean }) {
  return (
    <a
      aria-current={current ? "page" : undefined}
      className={cn(
        "inline-grid h-9 min-w-9 place-items-center rounded-(--radius) px-2 text-sm/5 font-medium text-tk-nav-ink tabular-nums no-underline outline-offset-2 outline-ring transition-colors hover:bg-foreground/7 hover:text-foreground focus-visible:outline-2 aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function PaginationPrevious({ className, children = "Previous", ...props }: React.ComponentProps<"a">) {
  return (
    <a className={cn(step, className)} {...props}>
      <Arrow d="M19 12H5M11 6l-6 6 6 6" />
      <span className="max-sm:sr-only">{children}</span>
    </a>
  );
}

export function PaginationNext({ className, children = "Next", ...props }: React.ComponentProps<"a">) {
  return (
    <a className={cn(step, className)} {...props}>
      <span className="max-sm:sr-only">{children}</span>
      <Arrow d="M5 12h14M13 6l6 6-6 6" />
    </a>
  );
}

/** The three dots where pages are left out. */
export function PaginationGap({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span aria-hidden="true" className={cn("grid h-9 w-7 place-items-center text-sm/5 text-tk-faint", className)} {...props}>
      …
    </span>
  );
}
