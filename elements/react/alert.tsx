import * as React from "react";
import { cn } from "@/lib/utils";

const marks = {
  info: { tone: "text-foreground", d: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5M12 7.5v.5" },
  success: { tone: "text-tk-good", d: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12.5l2.8 2.8L16 9.5" },
  error: { tone: "text-destructive", d: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.5V13M12 16v.5" },
};

/** A note in the page. An error is announced at once (role="alert"), the others when the reader is free. */
export function Alert({
  variant = "info",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { variant?: keyof typeof marks }) {
  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={cn("flex items-start gap-3 rounded-[calc(var(--radius)*1.6)] bg-card p-4 text-left shadow-[inset_0_0_0_1px_var(--border)]", className)}
      {...props}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("mt-px size-[18px] shrink-0", marks[variant].tone)}
      >
        <path d={marks[variant].d} />
      </svg>
      <div className="grid min-w-0 flex-auto gap-0.5">{children}</div>
    </div>
  );
}

export function AlertTitle({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-sm/5 font-semibold text-foreground", className)} {...props} />;
}

export function AlertText({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-sm/5 text-muted-foreground", className)} {...props} />;
}
