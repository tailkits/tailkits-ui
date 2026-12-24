"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * What the popover does, as plain DOM (the copied HTML carries this same function). The browser's
 * popover opens and closes it (a button with popovertarget="<the popover's id>", Esc, a click
 * outside). This function puts it under its button, or over it when there is no room. A link or
 * a button with data-popover="<id>" and data-hover opens it when pointed at or focused.
 */
function popover(root: HTMLElement) {
  if (!root.hasAttribute("popover")) return () => {};
  const off = new AbortController();
  const opener = () => (root.id ? document.querySelector<HTMLElement>('[popovertarget="' + root.id + '"], [data-popover="' + root.id + '"]') : null);
  const place = () => {
    const button = opener();
    if (!button) return;
    const box = button.getBoundingClientRect();
    const width = root.offsetWidth;
    const height = root.offsetHeight;
    const align = root.getAttribute("data-align");
    const left = align === "end" ? box.right - width : align === "center" ? box.left + box.width / 2 - width / 2 : box.left;
    const under = box.bottom + 8;
    const over = box.top - 8 - height;
    root.style.left = Math.max(8, Math.min(left, window.innerWidth - width - 8)) + "px";
    root.style.top = (under + height > window.innerHeight - 8 && over >= 8 ? over : under) + "px";
  };
  const whenOpen = () => {
    if (root.matches(":popover-open")) place();
  };
  // hidden until it is in its place: the browser shows a popover before it tells the page
  root.addEventListener(
    "beforetoggle",
    (event) => {
      if ((event as ToggleEvent).newState === "open") root.style.visibility = "hidden";
    },
    { signal: off.signal },
  );
  root.addEventListener(
    "toggle",
    (event) => {
      if ((event as ToggleEvent).newState !== "open") return;
      place();
      root.style.visibility = "";
    },
    { signal: off.signal },
  );
  window.addEventListener("resize", whenOpen, { signal: off.signal });
  window.addEventListener("scroll", whenOpen, { signal: off.signal, capture: true, passive: true });
  // a card that opens when you point: a short wait both ways, so the pointer can cross the gap
  let timer = 0;
  const later = (open: boolean) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(
      () => {
        if (open === root.matches(":popover-open")) return;
        if (open) root.showPopover();
        else root.hidePopover();
      },
      open ? 200 : 250,
    );
  };
  const button = opener();
  if (button && button.hasAttribute("data-hover")) {
    for (const part of [button, root]) {
      part.addEventListener("pointerenter", () => later(true), { signal: off.signal });
      part.addEventListener("pointerleave", () => later(false), { signal: off.signal });
    }
    button.addEventListener("focus", () => later(true), { signal: off.signal });
    button.addEventListener("blur", () => later(false), { signal: off.signal });
  }
  return () => {
    window.clearTimeout(timer);
    off.abort();
  };
}

export const behaviours = { popover };

/**
 * A floating card: 16px inside, 16px corners. Open it from a button with popoverTarget="<id>".
 * Name it with aria-label when it holds things to press: it is then announced as a dialog.
 * `open` shows it in the page, still, for a picture.
 */
export function Popover({
  id,
  align = "start",
  open = false,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { id: string; align?: "start" | "center" | "end"; open?: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => popover(ref.current!), []);
  return (
    <div
      ref={ref}
      id={id}
      role={props["aria-label"] || props["aria-labelledby"] ? "dialog" : undefined}
      {...(open ? {} : { popover: "auto" as const, "data-tk": "popover", "data-align": align })}
      className={cn("m-0 w-75 max-w-[calc(100vw-1rem)] rounded-[calc(var(--radius)*1.6)] bg-card p-4 text-left text-foreground shadow-tk-float", className)}
      {...props}
    >
      <div className="grid gap-3">{children}</div>
    </div>
  );
}

export function PopoverTitle({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-sm/5 font-semibold text-foreground", className)} {...props} />;
}

export function PopoverText({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-sm/5 text-muted-foreground", className)} {...props} />;
}
