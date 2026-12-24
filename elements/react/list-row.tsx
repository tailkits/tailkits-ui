import * as React from "react";
import { cn } from "@/lib/utils";

export function List({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul className={cn("m-0 list-none p-0", className)} {...props} />;
}

/** A row: something in front (an avatar, a tile), two lines, something at the end. 12px above and below, a hairline between rows. */
export function ListRow({ className, ...props }: React.ComponentProps<"li">) {
  return <li className={cn("flex items-center gap-3 border-t border-border py-3 first:border-t-0", className)} {...props} />;
}

export function ListRowBody({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("grid min-w-0 flex-auto", className)} {...props} />;
}

export function ListRowTitle({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("truncate text-sm/5 font-medium text-foreground", className)} {...props} />;
}

export function ListRowText({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("truncate text-sm/5 text-muted-foreground", className)} {...props} />;
}

/** A 40px tile for an icon, in front of a row. */
export function ListRowTile({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-[calc(var(--radius)*1.2)] bg-card text-foreground shadow-[inset_0_0_0_1px_var(--border)] [&_svg]:size-[18px]",
        className,
      )}
      {...props}
    />
  );
}

/** A row that is a link, for a side list of pages. The page you are on carries aria-current="page". */
export function ListLink({ className, ...props }: React.ComponentProps<"a">) {
  return (
    <a
      className={cn(
        "flex items-center gap-2.5 rounded-(--radius) px-3 py-2.5 text-sm/5 font-medium text-tk-nav-ink no-underline outline-offset-2 outline-ring transition-colors hover:bg-foreground/7 hover:text-foreground focus-visible:outline-2 aria-[current=page]:bg-foreground/7 aria-[current=page]:text-foreground [&_svg]:size-4 [&_svg]:shrink-0",
        className,
      )}
      {...props}
    />
  );
}
