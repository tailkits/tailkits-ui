import * as React from "react";
import { cn } from "@/lib/utils";

/** A label, its control and what is said under it, 6px apart. */
export function Field({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("grid min-w-0 gap-1.5", className)} {...props} />;
}

export function Label({ className, ...props }: React.ComponentProps<"label">) {
  return <label className={cn("text-sm/5 font-medium text-foreground", className)} {...props} />;
}

/** A line of help under the control. Name it from the control with aria-describedby. */
export function Hint({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-sm/5 text-tk-faint", className)} {...props} />;
}

/** What is wrong, under a control that has aria-invalid. */
export function FieldError({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-sm/5 font-medium text-destructive", className)} {...props} />;
}
