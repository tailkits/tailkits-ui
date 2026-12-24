import * as React from "react";
import { cn } from "@/lib/utils";

export function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      className={cn(
        "shrink-0 rounded-[calc(var(--radius)*0.6)] bg-foreground/7 px-1.5 font-sans text-xs/5 font-medium text-muted-foreground shadow-[inset_0_0_0_1px_var(--border)]",
        className,
      )}
      {...props}
    />
  );
}
