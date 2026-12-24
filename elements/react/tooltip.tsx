"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * The tip shows with CSS alone, when its part is pointed at or reached with the keyboard. This is
 * the one thing CSS cannot do, as plain DOM (the copied HTML carries this same function): Esc
 * puts the tip away until the pointer or the focus comes back.
 */
function tooltip(root: HTMLElement) {
  const off = new AbortController();
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && root.matches(":hover, :focus-within")) root.setAttribute("data-dismissed", "");
    },
    { signal: off.signal },
  );
  for (const type of ["pointerleave", "focusout"]) root.addEventListener(type, () => root.removeAttribute("data-dismissed"), { signal: off.signal });
  return () => off.abort();
}

export const behaviours = { tooltip };

const sides = {
  top: "bottom-full mb-2",
  bottom: "top-full mt-2",
};

/**
 * A few words about the part it wraps: a name, a key, a reason. The part must be one that can take
 * the focus (a button, a link); it is described by the tip (aria-describedby is added for you).
 * `open` keeps the tip shown, for a picture.
 */
export function Tooltip({
  id,
  text,
  shortcut,
  side = "top",
  open = false,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  id: string;
  text: React.ReactNode;
  shortcut?: React.ReactNode;
  side?: keyof typeof sides;
  open?: boolean;
  children: React.ReactElement<{ "aria-describedby"?: string }>;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  React.useEffect(() => tooltip(ref.current!), []);
  return (
    <span ref={ref} data-tk="tooltip" className={cn("group/tip relative inline-flex", className)} {...props}>
      {React.cloneElement(children, { "aria-describedby": id })}
      <span
        role="tooltip"
        id={id}
        className={cn(
          "pointer-events-none absolute left-1/2 z-50 flex w-max max-w-54 -translate-x-1/2 items-center gap-2 rounded-[calc(var(--radius)*0.8)] bg-foreground px-2.5 py-1.5 text-left text-xs/4 font-medium text-background shadow-[0_8px_18px_-10px_rgb(0_0_0/0.45)]",
          sides[side],
          !open &&
            "invisible opacity-0 transition-opacity delay-150 duration-100 group-hover/tip:visible group-hover/tip:opacity-100 group-has-focus-visible/tip:visible group-has-focus-visible/tip:opacity-100 group-data-dismissed/tip:invisible! group-data-dismissed/tip:opacity-0! motion-reduce:transition-none",
        )}
      >
        {text}
        {shortcut != null && <span className="text-background/70 tabular-nums">{shortcut}</span>}
      </span>
    </span>
  );
}
