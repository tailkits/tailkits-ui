import * as React from "react";
import { cn } from "@/lib/utils";

export function Breadcrumb({ className, ...props }: React.ComponentProps<"nav">) {
  return <nav aria-label="Breadcrumb" className={className} {...props} />;
}

export function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return <ol className={cn("m-0 flex list-none flex-wrap items-center gap-1.5 p-0 text-sm/5", className)} {...props} />;
}

export function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li className={cn("inline-flex items-center gap-1.5", className)} {...props} />;
}

export function BreadcrumbLink({ className, ...props }: React.ComponentProps<"a">) {
  return (
    <a
      className={cn("rounded-sm text-muted-foreground no-underline outline-offset-2 outline-ring hover:text-foreground hover:underline hover:underline-offset-[3px] focus-visible:outline-2", className)}
      {...props}
    />
  );
}

/** The page you are on: last, in ink, not a link. */
export function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">) {
  return <span aria-current="page" className={cn("font-medium text-foreground", className)} {...props} />;
}

/** The chevron between two steps of the path. */
export function BreadcrumbSeparator({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li aria-hidden="true" className={cn("inline-grid text-tk-faint", className)} {...props}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
        <path d="m9 6 6 6-6 6" />
      </svg>
    </li>
  );
}
