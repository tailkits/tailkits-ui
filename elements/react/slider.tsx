"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * What the slider does when moved, as plain DOM (the copied HTML carries this same function):
 * the ink follows the knob (--from and --to on the root, from 0 to 1), two knobs do not cross,
 * and the element named in data-output shows the value ("{0} to {1}" in data-format).
 */
function slider(root: HTMLElement) {
  const off = new AbortController();
  const inputs = Array.from(root.querySelectorAll<HTMLInputElement>('input[type="range"]'));
  if (!inputs.length) return () => {};
  const share = (input: HTMLInputElement) => {
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    return max > min ? (Number(input.value) - min) / (max - min) : 0;
  };
  const draw = (moved?: EventTarget | null) => {
    const last = inputs[inputs.length - 1];
    if (inputs.length > 1) {
      if (Number(inputs[0].value) > Number(last.value)) {
        if (moved === last) last.value = inputs[0].value;
        else inputs[0].value = last.value;
      }
      root.style.setProperty("--from", String(share(inputs[0])));
    }
    root.style.setProperty("--to", String(share(last)));
    const output = document.getElementById(root.getAttribute("data-output") ?? "");
    if (output) {
      const format = root.getAttribute("data-format") || (inputs.length > 1 ? "{0} to {1}" : "{0}");
      output.textContent = format.replace("{0}", inputs[0].value).replace("{1}", last.value);
    }
  };
  root.addEventListener("input", (event) => draw(event.target), { signal: off.signal });
  draw();
  return () => off.abort();
}

export const behaviours = { slider };

const share = (value: number, min: number, max: number) => (max > min ? Math.max(0, Math.min(1, (value - min) / (max - min))) : 0);

const range =
  "absolute inset-0 m-0 size-full cursor-pointer appearance-none bg-transparent outline-none disabled:cursor-not-allowed [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow-[0_0_0_1.5px_var(--foreground),0_2px_6px_rgb(0_0_0/0.32)] [&::-moz-range-track]:h-5 [&::-moz-range-track]:bg-transparent [&::-webkit-slider-runnable-track]:h-5 [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_0_0_1.5px_var(--foreground),0_2px_6px_rgb(0_0_0/0.32)] [&:focus-visible::-moz-range-thumb]:outline-2 [&:focus-visible::-moz-range-thumb]:outline-offset-2 [&:focus-visible::-moz-range-thumb]:outline-ring [&:focus-visible::-webkit-slider-thumb]:outline-2 [&:focus-visible::-webkit-slider-thumb]:outline-offset-2 [&:focus-visible::-webkit-slider-thumb]:outline-ring";

const track = "pointer-events-none absolute inset-x-0 top-[7px] h-1.5 rounded-full bg-foreground/16";
const ink = "pointer-events-none absolute top-[7px] h-1.5 rounded-full bg-foreground";

type Shown = {
  /** The id of an element that shows the value as it moves (an <output>). */
  output?: string;
  /** How that element words it: "{0} seats", "{0} to {1}". */
  format?: string;
};

/** One value on a 6px track, with a 20px knob. It is the browser's own range field, so the keyboard and a form work. */
export function Slider({
  min = 0,
  max = 100,
  defaultValue = min,
  output,
  format,
  className,
  style,
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "min" | "max" | "defaultValue" | "value"> & Shown & { min?: number; max?: number; defaultValue?: number }) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => slider(ref.current!), []);
  return (
    <div
      ref={ref}
      data-tk="slider"
      data-output={output}
      data-format={format}
      className={cn("relative h-5 has-disabled:opacity-45", className)}
      style={{ "--to": share(defaultValue, min, max), ...style } as React.CSSProperties}
    >
      <span aria-hidden="true" className={track} />
      <span aria-hidden="true" className={cn(ink, "left-0 w-[calc(10px_+_var(--to)_*_(100%_-_20px))]")} />
      <input type="range" min={min} max={max} defaultValue={defaultValue} className={range} {...props} />
    </div>
  );
}

/** Two knobs for a span: from 8 to 20. `name` sends name-from and name-to with a form. */
export function SliderRange({
  min = 0,
  max = 100,
  step,
  defaultValue = [min, max],
  name,
  labels = ["From", "To"],
  disabled = false,
  output,
  format,
  className,
  style,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue" | "children"> &
  Shown & { min?: number; max?: number; step?: number; defaultValue?: [number, number]; name?: string; labels?: [string, string]; disabled?: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => slider(ref.current!), []);
  const knobs = cn(range, "pointer-events-none [&::-moz-range-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:pointer-events-auto");
  return (
    <div
      ref={ref}
      data-tk="slider"
      data-output={output}
      data-format={format}
      role="group"
      className={cn("relative h-5 has-disabled:opacity-45", className)}
      style={{ "--from": share(defaultValue[0], min, max), "--to": share(defaultValue[1], min, max), ...style } as React.CSSProperties}
      {...props}
    >
      <span aria-hidden="true" className={track} />
      <span
        aria-hidden="true"
        className={cn(ink, "left-[calc(10px_+_var(--from)_*_(100%_-_20px))] w-[calc((var(--to)_-_var(--from))_*_(100%_-_20px))]")}
      />
      <input type="range" min={min} max={max} step={step} defaultValue={defaultValue[0]} name={name && `${name}-from`} aria-label={labels[0]} disabled={disabled} className={knobs} />
      <input type="range" min={min} max={max} step={step} defaultValue={defaultValue[1]} name={name && `${name}-to`} aria-label={labels[1]} disabled={disabled} className={knobs} />
    </div>
  );
}
