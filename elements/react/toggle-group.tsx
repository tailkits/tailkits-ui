import * as React from "react";
import { cn } from "@/lib/utils";

const groups = {
  tray: "gap-0.5 rounded-[calc(var(--radius)*1.4)] bg-card p-1 shadow-[inset_0_0_0_1px_var(--border)]",
  joined:
    "overflow-hidden rounded-(--radius) border border-tk-secondary-line bg-secondary [&>label]:h-auto [&>label]:rounded-none [&>label]:px-3.5 [&>label]:py-[9px] [&>label]:-outline-offset-2 [&>label+label]:border-l [&>label+label]:border-tk-secondary-line",
};

/**
 * Buttons that stay pressed. Each one is a checkbox (several may be on) or a radio button (one of the
 * group), so the keyboard and a form work with no script. `tray`: quiet buttons in a tray, for a toolbar.
 * `joined`: one outline around all, for "pick one".
 */
export function ToggleGroup({ variant = "tray", className, ...props }: React.ComponentProps<"div"> & { variant?: keyof typeof groups }) {
  return <div role="group" className={cn("inline-flex max-w-full items-center", groups[variant], className)} {...props} />;
}

/** One button of the group. Give radio buttons of one group the same `name`; name an icon with aria-label. */
export function ToggleGroupItem({
  type = "checkbox",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"input">, "type"> & { type?: "checkbox" | "radio" }) {
  return (
    <label
      className={cn(
        "inline-flex h-9 min-w-9 cursor-pointer items-center justify-center gap-2 rounded-(--radius) px-2.5 text-sm/5 font-medium whitespace-nowrap text-muted-foreground outline-offset-2 outline-ring transition-colors select-none hover:text-foreground has-checked:bg-foreground/7 has-checked:text-foreground has-focus-visible:outline-2 has-disabled:pointer-events-none has-disabled:opacity-45 [&_svg]:size-4 [&_svg]:shrink-0",
        className,
      )}
    >
      <input type={type} className="sr-only" {...props} />
      {children}
    </label>
  );
}

/** A thin line between two sets of buttons in a tray. */
export function ToggleGroupSeparator({ className, ...props }: React.ComponentProps<"span">) {
  return <span aria-hidden="true" className={cn("mx-1 h-5 w-px shrink-0 bg-border", className)} {...props} />;
}

/** One button that stays pressed, on its own: a checkbox that looks like the quiet button. An icon inside fills when it is on. */
export function Toggle({ className, children, ...props }: Omit<React.ComponentProps<"input">, "type">) {
  return (
    <label
      className={cn(
        "group inline-flex cursor-pointer items-center justify-center gap-2 rounded-(--radius) bg-secondary px-4 py-2.5 text-sm/5 font-medium whitespace-nowrap text-foreground shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] outline-offset-2 outline-ring transition-colors select-none has-checked:bg-foreground/7 has-focus-visible:outline-2 has-disabled:pointer-events-none has-disabled:opacity-45 [&_svg]:size-4 [&_svg]:shrink-0 has-checked:[&_svg]:fill-current",
        className,
      )}
    >
      <input type="checkbox" className="sr-only" {...props} />
      {children}
    </label>
  );
}
