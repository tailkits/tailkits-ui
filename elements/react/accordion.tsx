import * as React from "react";
import { cn } from "@/lib/utils";

export function Accordion({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("w-full", className)} {...props} />;
}

/** One question: the browser's own <details>. Give every item the same `name` to keep one open at a time. */
export function AccordionItem({ className, ...props }: React.ComponentProps<"details">) {
  return <details className={cn("group border-t border-border first:border-t-0", className)} {...props} />;
}

export function AccordionTrigger({ className, children, ...props }: React.ComponentProps<"summary">) {
  return (
    <summary
      className={cn(
        "flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm py-4 text-base/6 font-semibold text-foreground outline-offset-2 outline-ring focus-visible:outline-2 [&::-webkit-details-marker]:hidden",
        className,
      )}
      {...props}
    >
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        className="size-[18px] shrink-0 text-muted-foreground transition-transform duration-150 group-open:rotate-45 motion-reduce:transition-none"
      >
        <path d="M12 5v14M5 12h14" />
      </svg>
    </summary>
  );
}

export function AccordionContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("pr-10 pb-[18px] text-base/[26px] text-muted-foreground", className)} {...props} />;
}
