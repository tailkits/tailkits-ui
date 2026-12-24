import * as React from "react";
import { cn } from "@/lib/utils";

const variants = {
  outline: "bg-card text-foreground shadow-[inset_0_0_0_1px_var(--border)]",
  ink: "bg-primary text-primary-foreground",
  muted: "bg-foreground/7 text-muted-foreground",
  accent: "bg-accent text-accent-foreground",
};

const sizes = {
  md: "gap-1.5 px-2.5 py-1 text-sm/5",
  sm: "h-6 gap-1 px-2 py-0.5 text-sm/5",
  xs: "gap-1 px-2 py-0.5 text-xs/4",
};

/** A label pill: 28px (md), 24px (sm) or 20px (xs). */
export function Badge({
  variant = "outline",
  size = "md",
  className,
  ...props
}: React.ComponentProps<"span"> & { variant?: keyof typeof variants; size?: keyof typeof sizes }) {
  return (
    <span
      className={cn("inline-flex items-center rounded-full font-medium whitespace-nowrap [&_svg]:size-3.5 [&_svg]:shrink-0", sizes[size], variants[variant], className)}
      {...props}
    />
  );
}

/** A 6px dot in front of the badge's word. Colour it with a text class: text-tk-good, text-destructive. */
export function BadgeDot({ className, ...props }: React.ComponentProps<"span">) {
  return <span aria-hidden="true" className={cn("size-1.5 shrink-0 rounded-full bg-current", className)} {...props} />;
}
