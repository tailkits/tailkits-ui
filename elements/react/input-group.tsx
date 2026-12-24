"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * What the buttons inside a field do, as plain DOM (the copied HTML carries this same function):
 * a button with data-reveal shows and hides the password; a button with data-copy copies the
 * field's value (or the text marked data-copy-text) and says "Copied" for a moment.
 */
function inputGroup(root: HTMLElement) {
  const off = new AbortController();
  root.addEventListener(
    "click",
    (event) => {
      const button = (event.target as HTMLElement).closest<HTMLButtonElement>("button");
      if (!button || !root.contains(button)) return;
      const input = root.querySelector<HTMLInputElement>("input");
      if (button.hasAttribute("data-reveal") && input) {
        // "Show|Hide": what the button says while the password is hidden, and while it shows
        const words = (button.getAttribute("data-reveal") || "Show|Hide").split("|");
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        button.setAttribute("aria-pressed", String(show));
        button.textContent = words[show ? 1 : 0];
      }
      if (button.hasAttribute("data-copy") && navigator.clipboard) {
        const marked = root.querySelector<HTMLElement>("[data-copy-text]");
        const text = button.getAttribute("data-copy") || (marked ? marked.textContent || "" : input ? input.value : "");
        const label = button.querySelector<HTMLElement>("[data-copy-label]");
        navigator.clipboard.writeText(text.trim()).then(() => {
          if (!label) return;
          const before = label.getAttribute("data-copy-label") || label.textContent || "";
          label.setAttribute("data-copy-label", before);
          label.textContent = "Copied";
          window.setTimeout(() => {
            label.textContent = before;
          }, 1600);
        });
      }
    },
    { signal: off.signal },
  );
  return () => off.abort();
}

export const behaviours = { "input-group": inputGroup };

/** The field's 40px box with more inside it: a word before or after, an icon, a button. */
export function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => inputGroup(ref.current!), []);
  return (
    <div
      ref={ref}
      data-tk="input-group"
      className={cn(
        "flex min-w-0 items-center gap-2 rounded-(--radius) bg-card px-3 text-sm/5 font-medium text-foreground shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] has-[input:disabled]:bg-foreground/7 has-[input:focus-visible]:shadow-[inset_0_0_0_1.5px_var(--foreground)] has-aria-invalid:shadow-[inset_0_0_0_1.5px_var(--destructive)]",
        className,
      )}
      {...props}
    />
  );
}

export function InputGroupInput({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "min-w-0 flex-auto appearance-none bg-transparent py-2.5 text-sm/5 font-medium text-foreground outline-none placeholder:text-tk-faint placeholder:opacity-100 disabled:cursor-not-allowed disabled:text-tk-faint",
        className,
      )}
      {...props}
    />
  );
}

/** A word or an icon before or after the field: https://, USD, a magnifying glass. */
export function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("flex shrink-0 items-center whitespace-nowrap text-tk-faint [&_svg]:size-4", className)} {...props} />;
}

/** A filled segment at the start of the box: tailkits.com/ */
export function InputGroupAddon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "my-px -ml-[calc(0.75rem-1px)] flex shrink-0 items-center self-stretch rounded-l-[calc(var(--radius)-1px)] border-r border-tk-secondary-line bg-foreground/7 px-3 whitespace-nowrap text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

const button =
  "-mr-1.5 inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[calc(var(--radius)*0.7)] px-2 py-1 text-sm/5 font-medium outline-offset-1 outline-ring transition-colors focus-visible:outline-2 [&_svg]:size-3.5 [&_svg]:shrink-0";

/** A small button inside the box. */
export function InputGroupButton({ className, type = "button", ...props }: React.ComponentProps<"button">) {
  return <button type={type} className={cn(button, "text-muted-foreground hover:bg-foreground/7 hover:text-foreground", className)} {...props} />;
}

/** Shows and hides the password of the field beside it. */
export function InputGroupReveal({ show = "Show", hide = "Hide", className, ...props }: Omit<React.ComponentProps<"button">, "children"> & { show?: string; hide?: string }) {
  return (
    <button
      type="button"
      data-reveal={`${show}|${hide}`}
      aria-pressed="false"
      className={cn(button, "text-muted-foreground hover:bg-foreground/7 hover:text-foreground", className)}
      {...props}
    >
      {show}
    </button>
  );
}

/** Copies the field's value, or the text marked data-copy-text in the same box, or `text`. */
export function InputGroupCopy({ text = "", className, children = "Copy", ...props }: React.ComponentProps<"button"> & { text?: string }) {
  return (
    <button type="button" data-copy={text} className={cn(button, "bg-foreground/7 px-2.5 text-foreground hover:bg-foreground/11", className)} {...props}>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="9" width="11" height="11" rx="2.5" />
        <path d="M5 15V6.5A1.5 1.5 0 0 1 6.5 5H15" />
      </svg>
      <span data-copy-label="" aria-live="polite">
        {children}
      </span>
    </button>
  );
}
