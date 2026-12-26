"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * What the menu does, as plain DOM (the copied HTML carries this same function). The browser's
 * popover opens and closes it (a button with popovertarget="<the menu's id>", Esc, a click
 * outside). This function puts it under its button, moves the focus with the arrow keys, Home,
 * End and a typed letter, ticks the rows that can be ticked, and closes after a choice. The root
 * then sends "menu:select" with the row's data-value (or its words). Several buttons may open
 * one menu (a row of a list each): it stands under the one that was pressed.
 */
function menu(root: HTMLElement) {
  if (!root.hasAttribute("popover")) return () => {};
  const off = new AbortController();
  const openerOf = (at: EventTarget | null) => (root.id && at instanceof Element ? at.closest<HTMLElement>('[popovertarget="' + root.id + '"]') : null);
  let pressed: HTMLElement | null = null;
  const opener = () => (pressed && pressed.isConnected ? pressed : root.id ? document.querySelector<HTMLElement>('[popovertarget="' + root.id + '"]') : null);
  const rows = () => Array.from(root.querySelectorAll<HTMLElement>('[role^="menuitem"]:not([disabled])'));
  const place = () => {
    const button = opener();
    if (!button) return;
    const box = button.getBoundingClientRect();
    const width = root.offsetWidth;
    const height = root.offsetHeight;
    const left = root.getAttribute("data-align") === "end" ? box.right - width : box.left;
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
      const first = rows()[0];
      if (first) first.focus();
    },
    { signal: off.signal },
  );
  window.addEventListener("resize", whenOpen, { signal: off.signal });
  window.addEventListener("scroll", whenOpen, { signal: off.signal, capture: true, passive: true });
  // which of its buttons was pressed; open under one and pressed from another, it goes there
  document.addEventListener(
    "click",
    (event) => {
      const button = openerOf(event.target);
      if (!button) return;
      const moves = root.matches(":popover-open") && button !== opener();
      pressed = button;
      if (!moves) return;
      event.preventDefault();
      place();
      const first = rows()[0];
      if (first) first.focus();
    },
    { signal: off.signal, capture: true },
  );
  document.addEventListener(
    "keydown",
    (event) => {
      const button = event.key === "ArrowDown" ? openerOf(event.target) : null;
      if (button && !root.matches(":popover-open")) {
        event.preventDefault();
        pressed = button;
        root.showPopover();
      }
    },
    { signal: off.signal },
  );
  root.addEventListener(
    "keydown",
    (event) => {
      const all = rows();
      const at = all.indexOf(document.activeElement as HTMLElement);
      let to: HTMLElement | undefined;
      if (event.key === "Tab") root.hidePopover();
      else if (event.key === "ArrowDown") to = all[(at + 1) % all.length];
      else if (event.key === "ArrowUp") to = all[(at - 1 + all.length) % all.length];
      else if (event.key === "Home") to = all[0];
      else if (event.key === "End") to = all[all.length - 1];
      else if (event.key.length === 1 && event.key !== " " && !event.ctrlKey && !event.metaKey) {
        const letter = event.key.toLowerCase();
        to = all.slice(at + 1).concat(all.slice(0, at + 1)).find((row) => (row.textContent || "").trim().toLowerCase().startsWith(letter));
      }
      if (!to) return;
      event.preventDefault();
      to.focus();
    },
    { signal: off.signal },
  );
  root.addEventListener(
    "click",
    (event) => {
      const row = (event.target as HTMLElement).closest<HTMLElement>('[role^="menuitem"]');
      if (!row || !root.contains(row)) return;
      const role = row.getAttribute("role");
      if (role === "menuitemcheckbox") row.setAttribute("aria-checked", String(row.getAttribute("aria-checked") !== "true"));
      if (role === "menuitemradio") {
        const group = row.closest('[role="group"]') || root;
        group.querySelectorAll('[role="menuitemradio"]').forEach((other) => other.setAttribute("aria-checked", String(other === row)));
      }
      root.dispatchEvent(new CustomEvent("menu:select", { bubbles: true, detail: row.getAttribute("data-value") || (row.textContent || "").trim() }));
      root.hidePopover();
    },
    { signal: off.signal },
  );
  return () => off.abort();
}

export const behaviours = { menu };

/**
 * A floating tray of rows. Open it from a button with popoverTarget="<id>" (and aria-haspopup="menu").
 * `align="end"` lines its right edge up with the button's. `open` shows it in the page, still, for a picture.
 */
export function Menu({ id, align = "start", open = false, className, ...props }: React.ComponentProps<"div"> & { id: string; align?: "start" | "end"; open?: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => menu(ref.current!), []);
  return (
    <div
      ref={ref}
      id={id}
      role="menu"
      {...(open ? {} : { popover: "auto" as const, "data-tk": "menu", "data-align": align })}
      className={cn("m-0 w-58 max-w-[calc(100vw-1rem)] rounded-[calc(var(--radius)*1.4)] bg-card p-1 text-left text-foreground shadow-tk-float", className)}
      {...props}
    />
  );
}

/** A row. `type` makes it one that can be ticked: "checkbox" on its own, "radio" for one of a MenuGroup. */
export function MenuItem({
  type,
  checked = false,
  variant,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"button">, "type"> & { type?: "checkbox" | "radio"; checked?: boolean; variant?: "danger" }) {
  return (
    <button
      type="button"
      role={type === "checkbox" ? "menuitemcheckbox" : type === "radio" ? "menuitemradio" : "menuitem"}
      aria-checked={type ? checked : undefined}
      tabIndex={-1}
      className={cn(
        "group/row flex w-full cursor-pointer items-center gap-2.5 rounded-(--radius) px-3 py-2 text-left text-sm/5 font-medium text-tk-nav-ink outline-none transition-colors hover:bg-foreground/7 hover:text-foreground focus-visible:bg-foreground/7 focus-visible:text-foreground disabled:pointer-events-none disabled:opacity-45 aria-checked:text-foreground [&_svg]:size-4 [&_svg]:shrink-0",
        variant === "danger" && "text-destructive hover:text-destructive focus-visible:text-destructive",
        className,
      )}
      {...props}
    >
      {children}
      {type && (
        <svg
          aria-hidden="true"
          viewBox="-1 -1 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="ml-auto hidden group-aria-checked/row:block"
        >
          <path d="M3.5 8.5l3 3 6-7" />
        </svg>
      )}
    </button>
  );
}

/** A key or a count at the end of a row. */
export function MenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("ml-auto pl-4 text-xs/4 font-normal text-tk-faint tabular-nums", className)} {...props} />;
}

/** Rows under a small label. Radio rows of one group tick one at a time. */
export function MenuGroup({ label, className, children, ...props }: React.ComponentProps<"div"> & { label: string }) {
  return (
    <div role="group" aria-label={label} className={className} {...props}>
      <div aria-hidden="true" className="px-3 pt-1.5 pb-1 text-xs/4 font-medium text-tk-faint">
        {label}
      </div>
      {children}
    </div>
  );
}

export function MenuSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return <div role="separator" className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />;
}
