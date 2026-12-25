"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * What the dialog does, as plain DOM (the copied HTML carries this same function): anything with
 * data-opens="<the dialog's id>" opens it over the page; anything inside it with data-closes
 * closes it, and so does a click on the dark ground around it. Esc, keeping the keyboard inside
 * and giving the focus back are the browser's own <dialog>.
 *
 * A closing button gives its data-closes as the returnValue. Esc and the dark ground give none: the
 * browser would leave the word of the time before, and a page that acts on "delete" would act again.
 */
function dialog(root: HTMLDialogElement) {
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
      // the dialog itself has no padding, so a click that lands on it is a click on the ground around the panel
      if (closer ? root.contains(closer) : target === root) root.close(closer ? closer.getAttribute("data-closes") || "" : "");
    },
    { signal: off.signal },
  );
  return () => off.abort();
}

export const behaviours = { dialog };

const DialogContext = React.createContext("");

/**
 * A panel over the page: the card with the deep shadow, on a dark ground. Open it from any button
 * with data-opens="<id>". The first thing that can take the focus gets it, so put <DialogClose />
 * last, or give the field you want autoFocus.
 */
export function Dialog({ id, className, children, ...props }: React.ComponentProps<"dialog"> & { id: string }) {
  const ref = React.useRef<HTMLDialogElement>(null);
  React.useEffect(() => dialog(ref.current!), []);
  return (
    <DialogContext.Provider value={id}>
      <dialog
        ref={ref}
        id={id}
        data-tk="dialog"
        aria-labelledby={`${id}-title`}
        className={cn(
          "m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-110 overflow-y-auto rounded-[calc(var(--radius)*2)] bg-card p-0 text-left text-card-foreground shadow-tk-deep backdrop:bg-black/70 dark:shadow-[0_0_0_1px_var(--border),var(--tk-deep-shadow)]",
          className,
        )}
        {...props}
      >
        <div className="relative grid gap-5 p-6">{children}</div>
      </dialog>
    </DialogContext.Provider>
  );
}

export function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("grid gap-1.5 pr-7", className)} {...props} />;
}

/** The dialog's name: a headline, and what a screen reader says when the dialog opens. */
export function DialogTitle({ className, ...props }: React.ComponentProps<"h2">) {
  const id = React.useContext(DialogContext);
  return <h2 id={`${id}-title`} className={cn("font-heading text-2xl/[1.2] font-normal tracking-[-0.015em] text-foreground", className)} {...props} />;
}

export function DialogText({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-sm/5 text-muted-foreground", className)} {...props} />;
}

/** The buttons at the end. Give the ones that close the dialog data-closes. */
export function DialogActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-wrap justify-end gap-2", className)} {...props} />;
}

/** The cross in the corner. */
export function DialogClose({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      data-closes=""
      aria-label="Close"
      className={cn(
        "absolute top-3 right-3 grid size-8 cursor-pointer place-items-center rounded-[calc(var(--radius)*0.7)] text-muted-foreground outline-offset-2 outline-ring transition-colors hover:bg-foreground/7 hover:text-foreground focus-visible:outline-2",
        className,
      )}
      {...props}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="size-4">
        <path d="M6 6l12 12M18 6 6 18" />
      </svg>
    </button>
  );
}
