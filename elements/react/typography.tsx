import * as React from "react";
import { cn } from "@/lib/utils";

/** The page's one big line: Newsreader 400, 48px (36px on a phone). */
export function Display({ className, ...props }: React.ComponentProps<"h1">) {
  return <h1 className={cn("font-heading text-4xl/[1.1] font-normal tracking-[-0.02em] text-balance text-foreground sm:text-5xl/[1.08]", className)} {...props} />;
}

/** A section's headline: Newsreader 400, 36px (30px on a phone). */
export function Title({ className, ...props }: React.ComponentProps<"h2">) {
  return <h2 className={cn("font-heading text-3xl/[1.1] font-normal tracking-[-0.02em] text-balance text-foreground sm:text-4xl/[1.1]", className)} {...props} />;
}

/** A headline inside a section: Newsreader 400, 24px. */
export function Heading({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 className={cn("font-heading text-2xl/[1.2] font-normal tracking-[-0.015em] text-foreground", className)} {...props} />;
}

/** A card's title: Inter 600, 16px. */
export function Subheading({ className, ...props }: React.ComponentProps<"h4">) {
  return <h4 className={cn("text-base/[1.3] font-semibold tracking-[-0.01em] text-foreground", className)} {...props} />;
}

/** Running text: 16px on a 1.55 line. Links and code inside it are styled here. */
export function Text({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "text-base/[1.55] text-muted-foreground [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-[3px] [&_code]:rounded-[calc(var(--radius)*0.6)] [&_code]:bg-foreground/7 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-sm [&_code]:font-medium [&_code]:text-foreground [&_strong]:font-semibold [&_strong]:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

/** Small text: 14px on 20. */
export function Small({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-sm/5 text-muted-foreground", className)} {...props} />;
}

/** The smallest text: 12px on 16, faint. */
export function Caption({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-xs/4 text-tk-faint", className)} {...props} />;
}

/** A customer's words: Newsreader 400, 20px. Put it in a <figure> with a <figcaption> for who said it. */
export function Quote({ className, ...props }: React.ComponentProps<"blockquote">) {
  return <blockquote className={cn("m-0 font-heading text-xl/[1.35] tracking-[-0.01em] text-foreground", className)} {...props} />;
}

/** A list with a tick in front of each line: 14px medium. */
export function TickList({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul className={cn("m-0 grid list-none gap-2 p-0 text-sm/5 font-medium text-foreground", className)} {...props} />;
}

export function TickListItem({ className, children, ...props }: React.ComponentProps<"li">) {
  return (
    <li className={cn("flex items-start gap-2.5", className)} {...props}>
      <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-[3px] size-3.5 shrink-0">
        <path d="M3.5 8.5l3 3 6-7" />
      </svg>
      <span>{children}</span>
    </li>
  );
}
