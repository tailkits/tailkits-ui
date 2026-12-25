"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * What the drawer does, as plain DOM (the copied HTML carries this same function): anything with
 * data-opens="<the drawer's id>" opens it over the page; anything inside it with data-closes
 * closes it, and so does a click on the dark ground beside it. Esc, keeping the keyboard inside
 * and giving the focus back are the browser's own <dialog>.
 *
 * A closing button gives its data-closes as the returnValue. Esc and the dark ground give none: the
 * browser would leave the word of the time before, and a page that acts on "delete" would act again.
 */
function drawer(root: HTMLDialogElement) {
  const off = new AbortController();
  document.addEventListener(
    "click",
    (event) => {
      const opener = (event.target as HTMLElement).closest<HTMLElement>("[data-opens]");
      if (opener && root.id && opener.getAttribute("data-opens") === root.id && !root.open) {
        root.returnValue = "";
        root.showModal();
      }
    },
    { signal: off.signal },
  );
  // Esc, also when the page's own code opened it
  root.addEventListener("cancel", () => (root.returnValue = ""), { signal: off.signal });
  root.addEventListener(
    "click",
    (event) => {
      const target = event.target as HTMLElement;
      const closer = target.closest<HTMLElement>("[data-closes]");
      // the drawer itself has no padding, so a click that lands on it is a click on the ground beside the panel
      if (closer ? root.contains(closer) : target === root) root.close(closer ? closer.getAttribute("data-closes") || "" : "");
    },
    { signal: off.signal },
  );
  return () => off.abort();
}

export const behaviours = { drawer };

const DrawerContext = React.createContext("");

const sides = {
  right: "mr-2 ml-auto",
  left: "mr-auto ml-2",
};

/** The dialog as a tall panel, 8px from the window's edge. Open it from any button with data-opens="<id>". */
export function Drawer({ id, side = "right", className, children, ...props }: React.ComponentProps<"dialog"> & { id: string; side?: keyof typeof sides }) {
  const ref = React.useRef<HTMLDialogElement>(null);
  React.useEffect(() => drawer(ref.current!), []);
  return (
    <DrawerContext.Provider value={id}>
      <dialog
        ref={ref}
        id={id}
        data-tk="drawer"
        aria-labelledby={`${id}-title`}
        className={cn(
          "my-2 h-[calc(100dvh-1rem)] max-h-none w-[calc(100%-1rem)] max-w-85 overflow-hidden rounded-[calc(var(--radius)*2)] bg-card p-0 text-left text-card-foreground shadow-tk-deep backdrop:bg-black/70 dark:shadow-[0_0_0_1px_var(--border),var(--tk-deep-shadow)]",
          sides[side],
          className,
        )}
        {...props}
      >
        <div className="flex h-full flex-col">{children}</div>
      </dialog>
    </DrawerContext.Provider>
  );
}

/** The title with the cross beside it. */
export function DrawerHeader({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex items-center justify-between gap-3 pt-4 pr-3 pb-3 pl-5", className)} {...props}>
      {children}
      <button
        type="button"
        data-closes=""
        aria-label="Close"
        className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-[calc(var(--radius)*0.7)] text-muted-foreground outline-offset-2 outline-ring transition-colors hover:bg-foreground/7 hover:text-foreground focus-visible:outline-2"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="size-4">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </div>
  );
}

export function DrawerTitle({ className, ...props }: React.ComponentProps<"h2">) {
  const id = React.useContext(DrawerContext);
  return <h2 id={`${id}-title`} className={cn("font-heading text-2xl/[1.2] font-normal tracking-[-0.015em] text-foreground", className)} {...props} />;
}

/** What the drawer holds. It scrolls when it is taller than the window. */
export function DrawerBody({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("grid flex-auto content-start gap-5 overflow-y-auto px-5 pt-1 pb-5", className)} {...props} />;
}

/** The buttons at the foot, above a hairline. */
export function DrawerActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex gap-2 border-t border-border px-5 pt-3 pb-5", className)} {...props} />;
}
