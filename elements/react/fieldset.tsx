import * as React from "react";
import { cn } from "@/lib/utils";

/** A group of fields under one legend, 12px apart. */
export function Fieldset({ className, ...props }: React.ComponentProps<"fieldset">) {
  return <fieldset className={cn("grid min-w-0 gap-3 disabled:opacity-60", className)} {...props} />;
}

export function Legend({ className, ...props }: React.ComponentProps<"legend">) {
  return <legend className={cn("p-0 text-base/6 font-semibold text-foreground", className)} {...props} />;
}

/** A line of help right under the legend. */
export function FieldsetText({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("mt-0.5 mb-1 text-sm/5 text-muted-foreground", className)} {...props} />;
}

/** The group's buttons, at the end. */
export function FieldsetActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mt-1 flex flex-wrap justify-end gap-2", className)} {...props} />;
}
