import * as React from "react";
import { cn } from "@/lib/utils";

const sizes = {
  md: "rounded-[calc(var(--radius)*0.8)] px-2.5 py-1 text-sm/5",
  sm: "rounded-[calc(var(--radius)*0.6)] px-1.5 py-0.5 text-[0.875em]",
};

/** A command or a name in the monospace chip: md on its own line, sm inside a sentence. */
export function Code({ size = "md", className, ...props }: React.ComponentProps<"code"> & { size?: keyof typeof sizes }) {
  return <code className={cn("bg-foreground/7 font-mono font-medium wrap-anywhere text-foreground", sizes[size], className)} {...props} />;
}
