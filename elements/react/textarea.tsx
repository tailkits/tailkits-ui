import * as React from "react";
import { cn } from "@/lib/utils";

/** Starts at 80px and grows with what is typed, where the browser can (field-sizing); it can also be dragged taller. */
export function Textarea({ className, rows = 3, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      rows={rows}
      className={cn(
        "block field-sizing-content min-h-20 w-full min-w-0 resize-y appearance-none rounded-(--radius) bg-card px-3 py-2.5 text-sm/5 font-medium text-foreground shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] outline-none placeholder:text-tk-faint placeholder:opacity-100 focus-visible:shadow-[inset_0_0_0_1.5px_var(--foreground)] disabled:cursor-not-allowed disabled:bg-foreground/7 disabled:text-tk-faint aria-invalid:shadow-[inset_0_0_0_1.5px_var(--destructive)]",
        className,
      )}
      {...props}
    />
  );
}
