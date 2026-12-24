import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * 14px text and a line under each row. A cell keeps to one line, so on a narrow screen the table
 * scrolls sideways in its frame; the frame takes the keyboard's focus for that. `label` names the
 * frame for a screen reader. A cell that holds a sentence takes className="whitespace-normal".
 */
export function Table({ className, label, ...props }: React.ComponentProps<"table"> & { label?: string }) {
  return (
    <div
      role={label ? "region" : undefined}
      aria-label={label}
      tabIndex={0}
      className="w-full overflow-x-auto rounded-(--radius) outline-offset-2 outline-ring focus-visible:outline-2"
    >
      <table className={cn("w-full border-separate border-spacing-0 text-left text-sm/5", className)} {...props} />
    </div>
  );
}

export function TableHeader(props: React.ComponentProps<"thead">) {
  return <thead {...props} />;
}

export function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody className={cn("[&>tr:last-child>*]:border-b-0", className)} {...props} />;
}

export function TableRow(props: React.ComponentProps<"tr">) {
  return <tr {...props} />;
}

/** A heading cell: of a column (scope="col") or of a row (scope="row"). */
export function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return <th className={cn("border-b border-border py-3 pr-4 text-left align-middle font-medium whitespace-nowrap text-foreground last:pr-0", className)} {...props} />;
}

export function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return <td className={cn("border-b border-border py-3 pr-4 align-middle whitespace-nowrap text-muted-foreground last:pr-0", className)} {...props} />;
}
