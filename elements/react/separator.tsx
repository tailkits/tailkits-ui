import * as React from "react";
import { cn } from "@/lib/utils";

/** A hairline, across or down. With a word inside it becomes a line on each side of the word. */
export function Separator({
  orientation = "horizontal",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { orientation?: "horizontal" | "vertical" }) {
  if (children != null) {
    return (
      <div
        className={cn(
          "flex items-center gap-3 text-xs/4 font-medium text-tk-faint before:h-px before:flex-auto before:bg-border after:h-px after:flex-auto after:bg-border",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cn("shrink-0 bg-border", orientation === "vertical" ? "w-px self-stretch" : "h-px w-full", className)}
      {...props}
    />
  );
}
