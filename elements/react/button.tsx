import * as React from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-(--radius) text-sm/5 font-medium whitespace-nowrap no-underline outline-offset-2 outline-ring transition-colors focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45 aria-busy:cursor-progress [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0";

const variants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary:
    "bg-secondary text-secondary-foreground shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] hover:bg-foreground/5 dark:hover:bg-foreground/12",
  ghost: "px-3 text-tk-nav-ink hover:bg-foreground/7 hover:text-foreground",
  link: "gap-1.5 px-0 font-semibold text-foreground underline-offset-4 hover:underline",
  danger: "bg-destructive text-primary-foreground hover:bg-destructive/90",
};

const sizes = {
  md: "px-4 py-2.5",
  sm: "px-3 py-2",
  icon: "size-10 p-0",
  "icon-sm": "size-9 p-0",
};

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

/** The button's classes, for a link that looks like one: `<a className={buttonVariants({ variant: "link" })}>`. */
export function buttonVariants({ variant = "primary", size = "md", className }: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cn(base, sizes[size], variants[variant], className);
}

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: React.ComponentProps<"button"> & { variant?: ButtonVariant; size?: ButtonSize }) {
  return <button type={type} className={buttonVariants({ variant, size, className })} {...props} />;
}

const groups = {
  outline: "[&>*+*]:-ml-px",
  solid: "gap-px",
};

/**
 * Buttons that belong together, joined: Previous and Next, or an action and the button that opens
 * its menu. `outline` is for buttons with a line (they share it), `solid` for filled ones (a
 * hairline of the ground stays between them).
 */
export function ButtonGroup({ variant = "outline", className, ...props }: React.ComponentProps<"div"> & { variant?: keyof typeof groups }) {
  return (
    <div
      role="group"
      className={cn(
        "inline-flex max-w-full [&>*]:rounded-none [&>*]:focus-visible:z-10 [&>*:first-child]:rounded-l-(--radius) [&>*:last-child]:rounded-r-(--radius)",
        groups[variant],
        className,
      )}
      {...props}
    />
  );
}
