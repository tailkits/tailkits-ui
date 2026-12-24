import * as React from "react";
import { cn } from "@/lib/utils";

const variants = {
  outline: "shadow-[inset_0_0_0_1px_var(--border)]",
  raised: "shadow-tk-float",
};

const sizes = {
  md: "rounded-[calc(var(--radius)*1.8)] p-5",
  sm: "rounded-[calc(var(--radius)*1.6)] p-4",
};

/** White on the page with one hairline; raised, it takes the soft shadow instead. */
export function Card({
  variant = "outline",
  size = "md",
  className,
  ...props
}: React.ComponentProps<"div"> & { variant?: keyof typeof variants; size?: keyof typeof sizes }) {
  return <div className={cn("bg-card text-card-foreground", sizes[size], variants[variant], className)} {...props} />;
}

export function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 className={cn("text-base/6 font-semibold text-foreground", className)} {...props} />;
}

export function CardText({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-sm/5 text-muted-foreground", className)} {...props} />;
}
