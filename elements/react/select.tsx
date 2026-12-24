import * as React from "react";
import { cn } from "@/lib/utils";

/** The browser's own menu in the field's box. The class goes to the <select>. */
export function Select({ className, children, ...props }: React.ComponentProps<"select">) {
  return (
    <span className="relative block min-w-0">
      <select
        className={cn(
          "block w-full min-w-0 cursor-pointer appearance-none rounded-(--radius) bg-card py-2.5 pr-9 pl-3 text-sm/5 font-medium text-foreground shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] outline-none focus-visible:shadow-[inset_0_0_0_1.5px_var(--foreground)] disabled:cursor-not-allowed disabled:bg-foreground/7 disabled:text-tk-faint aria-invalid:shadow-[inset_0_0_0_1.5px_var(--destructive)]",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none absolute top-3 right-3 size-4 text-tk-faint"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </span>
  );
}
