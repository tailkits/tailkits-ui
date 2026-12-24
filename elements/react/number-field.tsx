"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * What the two buttons do, as plain DOM (the copied HTML carries this same function): one step
 * down or up within the field's min and max, and a button switches off at its end.
 */
function numberField(root: HTMLElement) {
  const off = new AbortController();
  const input = root.querySelector<HTMLInputElement>("input");
  if (!input) return () => {};
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("button[data-step]"));
  const sync = () => {
    for (const button of buttons) {
      const down = button.getAttribute("data-step") === "-1";
      const limit = down ? input.min : input.max;
      const at = limit !== "" && input.value !== "" && (down ? Number(input.value) <= Number(limit) : Number(input.value) >= Number(limit));
      button.disabled = input.disabled || at;
    }
  };
  root.addEventListener(
    "click",
    (event) => {
      const button = (event.target as HTMLElement).closest<HTMLButtonElement>("button[data-step]");
      if (!button || button.disabled) return;
      if (button.getAttribute("data-step") === "-1") input.stepDown();
      else input.stepUp();
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
    },
    { signal: off.signal },
  );
  input.addEventListener("input", sync, { signal: off.signal });
  sync();
  return () => off.abort();
}

export const behaviours = { "number-field": numberField };

const sizes = {
  md: { box: "h-10", button: "size-7" },
  sm: { box: "h-9", button: "size-6" },
};

const step =
  "grid shrink-0 cursor-pointer place-items-center rounded-[calc(var(--radius)*0.7)] bg-foreground/7 text-foreground transition-colors hover:bg-foreground/11 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-foreground/7";

/** A number with a button on each side. The arrow keys work in the field; the buttons are for the mouse and the finger. */
export function NumberField({
  size = "md",
  fewer = "One fewer",
  more = "One more",
  className,
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "size"> & { size?: keyof typeof sizes; fewer?: string; more?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => numberField(ref.current!), []);
  const value = props.defaultValue ?? props.value;
  const atMin = props.min != null && value != null && Number(value) <= Number(props.min);
  const atMax = props.max != null && value != null && Number(value) >= Number(props.max);
  return (
    <div
      ref={ref}
      data-tk="number-field"
      className={cn(
        "inline-flex w-34 items-center gap-1 rounded-(--radius) bg-card px-1.5 shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] has-[input:disabled]:bg-foreground/7 has-[input:focus-visible]:shadow-[inset_0_0_0_1.5px_var(--foreground)] has-aria-invalid:shadow-[inset_0_0_0_1.5px_var(--destructive)]",
        sizes[size].box,
        className,
      )}
    >
      <button type="button" data-step="-1" aria-label={fewer} tabIndex={-1} disabled={props.disabled || atMin} className={cn(step, sizes[size].button)}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-3.5">
          <path d="M5 12h14" />
        </svg>
      </button>
      <input
        type="number"
        inputMode="numeric"
        className="w-full min-w-0 flex-auto [appearance:textfield] bg-transparent text-center text-sm/5 font-medium text-foreground tabular-nums outline-none disabled:cursor-not-allowed disabled:text-tk-faint [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        {...props}
      />
      <button type="button" data-step="1" aria-label={more} tabIndex={-1} disabled={props.disabled || atMax} className={cn(step, sizes[size].button)}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-3.5">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
    </div>
  );
}
