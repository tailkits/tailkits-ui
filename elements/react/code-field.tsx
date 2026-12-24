"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * What the boxes do, as plain DOM (the copied HTML carries this same function): a digit moves to
 * the next box, Backspace goes back, a pasted or filled-in code spreads over the boxes. The whole
 * code is kept in the hidden field; when every box is full the root sends "code:complete".
 */
function codeField(root: HTMLElement) {
  const off = new AbortController();
  const boxes = Array.from(root.querySelectorAll<HTMLInputElement>('input:not([type="hidden"])'));
  const whole = root.querySelector<HTMLInputElement>('input[type="hidden"]');
  const sync = () => {
    const code = boxes.map((box) => box.value).join("");
    if (whole) whole.value = code;
    if (code.length === boxes.length) root.dispatchEvent(new CustomEvent("code:complete", { bubbles: true, detail: code }));
  };
  root.addEventListener(
    "input",
    (event) => {
      let at = boxes.indexOf(event.target as HTMLInputElement);
      if (at < 0) return;
      const digits = boxes[at].value.replace(/\D/g, "");
      boxes[at].value = "";
      for (const digit of digits) {
        if (at >= boxes.length) break;
        boxes[at].value = digit;
        at++;
      }
      if (digits) boxes[Math.min(at, boxes.length - 1)].focus();
      sync();
    },
    { signal: off.signal },
  );
  root.addEventListener(
    "keydown",
    (event) => {
      const at = boxes.indexOf(event.target as HTMLInputElement);
      if (at < 0) return;
      const to = event.key === "ArrowLeft" || (event.key === "Backspace" && !boxes[at].value) ? at - 1 : event.key === "ArrowRight" ? at + 1 : -1;
      if (to < 0 || to >= boxes.length) return;
      event.preventDefault();
      if (event.key === "Backspace") {
        boxes[to].value = "";
        sync();
      }
      boxes[to].focus();
    },
    { signal: off.signal },
  );
  root.addEventListener(
    "focusin",
    (event) => {
      const box = event.target as HTMLInputElement;
      if (boxes.includes(box)) box.select();
    },
    { signal: off.signal },
  );
  return () => off.abort();
}

export const behaviours = { "code-field": codeField };

/**
 * A code in boxes, one digit each: 44 by 52px on the page's ground. `split` puts a dash after that
 * many boxes (0 for none); `name` sends the whole code with a form.
 */
export function CodeField({
  length = 6,
  split = 3,
  name,
  label = "Code",
  defaultValue = "",
  invalid = false,
  disabled = false,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  length?: number;
  split?: number;
  name?: string;
  label?: string;
  defaultValue?: string;
  invalid?: boolean;
  disabled?: boolean;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => codeField(ref.current!), []);
  return (
    <div ref={ref} data-tk="code-field" role="group" aria-label={label} className={cn("flex max-w-full items-center gap-2", className)} {...props}>
      {Array.from({ length }, (_, i) => (
        <React.Fragment key={i}>
          {split > 0 && i === split && <span aria-hidden="true" className="h-[1.5px] w-2 shrink-0 bg-foreground/24" />}
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            aria-label={`Digit ${i + 1} of ${length}`}
            aria-invalid={invalid || undefined}
            disabled={disabled}
            defaultValue={defaultValue[i] ?? ""}
            className="h-13 w-11 min-w-0 shrink appearance-none rounded-(--radius) bg-background text-center font-heading text-2xl/none text-foreground lining-nums caret-foreground shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] outline-none focus:shadow-[inset_0_0_0_1.5px_var(--foreground)] disabled:cursor-not-allowed disabled:bg-foreground/7 disabled:text-tk-faint aria-invalid:shadow-[inset_0_0_0_1.5px_var(--destructive)]"
          />
        </React.Fragment>
      ))}
      {name && <input type="hidden" name={name} defaultValue={defaultValue} />}
    </div>
  );
}
