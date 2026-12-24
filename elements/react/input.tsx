import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "block w-full min-w-0 appearance-none rounded-(--radius) bg-card px-3 py-2.5 text-sm/5 font-medium text-foreground shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] outline-none placeholder:text-tk-faint placeholder:opacity-100 focus-visible:shadow-[inset_0_0_0_1.5px_var(--foreground)] disabled:cursor-not-allowed disabled:bg-foreground/7 disabled:text-tk-faint aria-invalid:shadow-[inset_0_0_0_1.5px_var(--destructive)]",
        className,
      )}
      {...props}
    />
  );
}
