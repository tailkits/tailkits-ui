"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * What the tabs do when pressed, as plain DOM (the copied HTML carries this same function):
 * a click or an arrow key chooses a tab, its panel shows and the others hide.
 * The root then sends a "tabs:change" event with the tab's value.
 */
function tabs(root: HTMLElement) {
  const off = new AbortController();
  const own = () => Array.from(root.querySelectorAll<HTMLElement>('[role="tab"]')).filter((tab) => tab.closest('[data-tk="tabs"]') === root);
  const choose = (tab: HTMLElement, focus: boolean) => {
    for (const other of own()) {
      const on = other === tab;
      other.setAttribute("aria-selected", String(on));
      other.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(other.getAttribute("aria-controls") ?? "");
      if (panel) panel.hidden = !on;
    }
    if (focus) tab.focus();
    root.dispatchEvent(new CustomEvent("tabs:change", { bubbles: true, detail: tab.getAttribute("data-value") }));
  };
  root.addEventListener(
    "click",
    (event) => {
      const tab = (event.target as HTMLElement).closest<HTMLElement>('[role="tab"]');
      if (tab && own().includes(tab) && tab.getAttribute("aria-selected") !== "true") choose(tab, false);
    },
    { signal: off.signal },
  );
  root.addEventListener(
    "keydown",
    (event) => {
      const all = own().filter((tab) => !tab.hasAttribute("disabled"));
      const at = all.indexOf((event.target as HTMLElement).closest<HTMLElement>('[role="tab"]') as HTMLElement);
      if (at < 0) return;
      const to =
        event.key === "ArrowRight" ? all[(at + 1) % all.length]
        : event.key === "ArrowLeft" ? all[(at - 1 + all.length) % all.length]
        : event.key === "Home" ? all[0]
        : event.key === "End" ? all[all.length - 1]
        : null;
      if (!to) return;
      event.preventDefault();
      choose(to, true);
    },
    { signal: off.signal },
  );
  return () => off.abort();
}

export const behaviours = { tabs };

const TabsContext = React.createContext({ id: "", value: "" });

/** Tabs and their panels. `defaultValue` names the tab that is open first; `id` starts the ids of the tabs and panels. */
export function Tabs({ id, defaultValue, className, ...props }: React.ComponentProps<"div"> & { defaultValue: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const made = React.useId();
  React.useEffect(() => tabs(ref.current!), []);
  return (
    <TabsContext.Provider value={{ id: id ?? made, value: defaultValue }}>
      <div ref={ref} id={id} data-tk="tabs" className={cn("grid min-w-0 gap-4", className)} {...props} />
    </TabsContext.Provider>
  );
}

const lists = {
  tray: "rounded-[calc(var(--radius)*1.4)] p-1",
  round: "rounded-full p-[5px] [&>[role=tab]]:rounded-full [&>[role=tab]]:px-4 [&>[role=tab]]:py-1.5",
};

/** The tray the tabs sit in. Name it with aria-label. */
export function TabList({ variant = "tray", className, ...props }: React.ComponentProps<"div"> & { variant?: keyof typeof lists }) {
  return (
    <div
      role="tablist"
      className={cn("inline-flex max-w-full gap-1 justify-self-start overflow-x-auto bg-foreground/7 shadow-[inset_0_0_0_1px_var(--border)]", lists[variant], className)}
      {...props}
    />
  );
}

export function Tab({ value, className, ...props }: React.ComponentProps<"button"> & { value: string }) {
  const tabs = React.useContext(TabsContext);
  const on = tabs.value === value;
  return (
    <button
      type="button"
      role="tab"
      id={`${tabs.id}-${value}-tab`}
      aria-controls={`${tabs.id}-${value}`}
      aria-selected={on}
      tabIndex={on ? 0 : -1}
      data-value={value}
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 rounded-(--radius) px-3 py-2 text-sm/5 font-medium whitespace-nowrap text-muted-foreground -outline-offset-2 outline-ring transition-colors hover:text-foreground focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-45 aria-selected:bg-card aria-selected:text-foreground aria-selected:shadow-tk-float [&_svg]:size-4 [&_svg]:shrink-0",
        className,
      )}
      {...props}
    />
  );
}

export function TabPanel({ value, className, ...props }: React.ComponentProps<"div"> & { value: string }) {
  const tabs = React.useContext(TabsContext);
  return (
    <div
      role="tabpanel"
      id={`${tabs.id}-${value}`}
      aria-labelledby={`${tabs.id}-${value}-tab`}
      hidden={tabs.value !== value}
      tabIndex={0}
      className={cn("rounded-sm outline-offset-4 outline-ring focus-visible:outline-2", className)}
      {...props}
    />
  );
}
