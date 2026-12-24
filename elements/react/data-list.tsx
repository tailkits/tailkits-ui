import * as React from "react";
import { cn } from "@/lib/utils";

export function DataList({ className, ...props }: React.ComponentProps<"dl">) {
  return <dl className={cn("m-0", className)} {...props} />;
}

/** One fact: the name on the left, the value on the right, a hairline above every row but the first. */
export function DataListItem({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex items-center justify-between gap-3 border-t border-border py-2.5 first:border-t-0", className)} {...props} />;
}

export function DataListLabel({ className, ...props }: React.ComponentProps<"dt">) {
  return <dt className={cn("text-sm/5 text-muted-foreground", className)} {...props} />;
}

export function DataListValue({ className, ...props }: React.ComponentProps<"dd">) {
  return <dd className={cn("m-0 text-right text-sm/5 font-medium text-foreground", className)} {...props} />;
}
