"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * What the toasts do, as plain DOM (the copied HTML carries this same function). The toasts wait,
 * hidden, in their corner. Anything with data-toast="<a toast's id>" shows that toast; so does a
 * "toast:show" event sent on it. It goes away after its time (data-duration, 0 to stay) or at its
 * cross; the time waits while the pointer or the focus is on the toasts.
 *
 * A modal <dialog> makes everything outside it inert: a toast left in the page under one is dimmed,
 * is not read out and cannot be pressed. So while a modal dialog is open the corner stands inside
 * the topmost one, as a popover (over the dialog, still at the window's corner), and goes back to
 * its place when the dialog closes.
 */
function toast(root: HTMLElement) {
  const off = new AbortController();
  const stage = root.querySelector<HTMLElement>("[data-toast-stage]")!;
  const timers = new Map<HTMLElement, number>();
  // The topmost modal dialog: the one the focus is in, or the last one open.
  const over = () => {
    const modal = Array.from(document.querySelectorAll<HTMLDialogElement>("dialog[open]")).filter((dialog) => dialog.matches(":modal"));
    return modal.reverse().find((dialog) => dialog.contains(document.activeElement)) ?? modal[0] ?? root;
  };
  const place = () => {
    if (!("showPopover" in stage)) return;
    const host = over();
    if (stage.parentElement === host && stage.isConnected) return;
    if (stage.hasAttribute("popover")) {
      if (stage.matches(":popover-open")) stage.hidePopover();
      stage.removeAttribute("popover");
    }
    host.append(stage);
    if (host !== root) {
      stage.setAttribute("popover", "manual");
      stage.showPopover();
    }
  };
  // A dialog opens or closes (its open attribute), or the dialog the corner stands in leaves the page.
  const watch = new MutationObserver((changes) => {
    if (!stage.isConnected || changes.some((change) => change.type === "attributes")) place();
  });
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ["open"], childList: true, subtree: true });
  place();
  let shown = 0;
  const hide = (item: HTMLElement) => {
    window.clearTimeout(timers.get(item));
    timers.delete(item);
    item.hidden = true;
  };
  const wait = (item: HTMLElement) => {
    window.clearTimeout(timers.get(item));
    const time = Number(item.getAttribute("data-duration") ?? 5000);
    if (time > 0) timers.set(item, window.setTimeout(() => hide(item), time));
  };
  const show = (item: HTMLElement) => {
    place();
    // the newest stands last, without moving it in the page
    item.style.order = String(++shown);
    item.hidden = false;
    wait(item);
  };
  const pause = () => timers.forEach((timer) => window.clearTimeout(timer));
  const resume = () => stage.querySelectorAll<HTMLElement>("[data-toast-item]:not([hidden])").forEach(wait);
  document.addEventListener(
    "click",
    (event) => {
      const opener = (event.target as HTMLElement).closest<HTMLElement>("[data-toast]");
      const item = opener ? document.getElementById(opener.getAttribute("data-toast") || "") : null;
      if (item && stage.contains(item)) show(item);
    },
    { signal: off.signal },
  );
  stage.addEventListener(
    "toast:show",
    (event) => {
      const item = (event.target as HTMLElement).closest<HTMLElement>("[data-toast-item]");
      if (item) show(item);
    },
    { signal: off.signal },
  );
  stage.addEventListener(
    "click",
    (event) => {
      const cross = (event.target as HTMLElement).closest<HTMLElement>("[data-dismiss]");
      const item = cross ? cross.closest<HTMLElement>("[data-toast-item]") : null;
      if (item) hide(item);
    },
    { signal: off.signal },
  );
  stage.addEventListener("pointerenter", pause, { signal: off.signal });
  stage.addEventListener("pointerleave", resume, { signal: off.signal });
  stage.addEventListener("focusin", pause, { signal: off.signal });
  stage.addEventListener("focusout", resume, { signal: off.signal });
  return () => {
    pause();
    off.abort();
    watch.disconnect();
    if (stage.parentElement !== root) {
      if (stage.matches(":popover-open")) stage.hidePopover();
      stage.removeAttribute("popover");
      root.append(stage);
    }
  };
}

export const behaviours = { toast };

/**
 * The corner the toasts show in: the bottom of the window, at the right on a wide one. Put it once
 * in the page, with its toasts inside. What you pass (a class, an id, a ref) goes to the corner
 * itself; the element around it only keeps its place in the page while it stands in a dialog.
 */
export function Toaster({ className, ...props }: React.ComponentProps<"div">) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => toast(ref.current!), []);
  return (
    <div ref={ref} data-tk="toast" className="contents">
      <div
        data-toast-stage=""
        role="region"
        aria-label="Notifications"
        className={cn(
          // from top-auto to text-inherit: what a popover would bring of its own, taken off
          "pointer-events-none fixed inset-x-0 top-auto bottom-0 z-50 m-0 flex h-auto w-auto max-w-none flex-col items-center gap-2 overflow-visible border-0 bg-transparent p-4 text-inherit sm:items-end",
          className,
        )}
        {...props}
      />
    </div>
  );
}

const marks = {
  info: { tone: "text-foreground", d: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5M12 7.5v.5" },
  success: { tone: "text-tk-good", d: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12.5l2.8 2.8L16 9.5" },
  error: { tone: "text-destructive", d: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.5V13M12 16v.5" },
};

type Shown = {
  id: string;
  /** How long it stays, in milliseconds. 0 keeps it until its cross is pressed. */
  duration?: number;
  /** Shown from the start: for a picture, or a toast the page opens with. */
  open?: boolean;
};

function Cross({ className }: { className: string }) {
  return (
    <button
      type="button"
      data-dismiss=""
      aria-label="Dismiss"
      className={cn("grid size-7 shrink-0 cursor-pointer place-items-center rounded-[calc(var(--radius)*0.7)] outline-offset-1 outline-ring transition-colors focus-visible:outline-2", className)}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="size-4">
        <path d="M6 6l12 12M18 6 6 18" />
      </svg>
    </button>
  );
}

/** A toast as a card: a state picture, a title, a line, a link. An error is announced at once. */
export function Toast({
  id,
  variant = "info",
  duration = 5000,
  open = false,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & Shown & { variant?: keyof typeof marks }) {
  return (
    <div
      id={id}
      data-toast-item=""
      data-duration={duration}
      hidden={!open}
      role={variant === "error" ? "alert" : "status"}
      className={cn("pointer-events-auto flex w-90 max-w-full items-start gap-3 rounded-[calc(var(--radius)*1.6)] bg-card py-3.5 pr-2.5 pl-4 text-left shadow-tk-float", className)}
      {...props}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("mt-px size-[18px] shrink-0", marks[variant].tone)}
      >
        <path d={marks[variant].d} />
      </svg>
      <div className="grid min-w-0 flex-auto gap-0.5">{children}</div>
      <Cross className="-mt-1 text-muted-foreground hover:bg-foreground/7 hover:text-foreground" />
    </div>
  );
}

export function ToastTitle({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-sm/5 font-semibold text-foreground", className)} {...props} />;
}

export function ToastText({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-sm/5 text-muted-foreground", className)} {...props} />;
}

/** What to do about it: a link or a button under the text. */
export function ToastAction({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={cn("mt-1.5 cursor-pointer justify-self-start rounded-sm text-sm/5 font-semibold text-foreground outline-offset-2 outline-ring hover:underline focus-visible:outline-2", className)}
      {...props}
    />
  );
}

/** A toast in one line, on the ink panel: Link copied. */
export function ToastLine({ id, duration = 3000, open = false, className, children, ...props }: React.ComponentProps<"div"> & Shown) {
  return (
    <div
      id={id}
      data-toast-item=""
      data-duration={duration}
      hidden={!open}
      role="status"
      className={cn(
        "pointer-events-auto inline-flex max-w-full items-center gap-2.5 rounded-[calc(var(--radius)*1.4)] bg-foreground py-2 pr-2 pl-3.5 text-left text-sm/5 font-medium text-background shadow-[0_12px_30px_-16px_rgb(0_0_0/0.5)] [&_svg]:size-4 [&_svg]:shrink-0",
        className,
      )}
      {...props}
    >
      {children}
      <Cross className="text-background/70 hover:bg-background/15 hover:text-background" />
    </div>
  );
}
