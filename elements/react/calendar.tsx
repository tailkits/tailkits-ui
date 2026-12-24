"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * What the calendar does, as plain DOM (the copied HTML carries this same function): the round
 * buttons turn the month, a click chooses a day (or, with data-mode="range", a first and a last
 * day), the arrow keys, Home, End, Page Up and Page Down move through the days. The 42 day
 * buttons stay in the page and are written over, so nothing is added or removed. The value
 * (2026-12-28, or 2027-01-11/2027-01-15) goes to the hidden field and to the element named in
 * data-output, and the root sends "calendar:change". A calendar in a popover closes it.
 */
function calendar(root: HTMLElement) {
  const off = new AbortController();
  const title = root.querySelector<HTMLElement>("[data-calendar-title]");
  const days = Array.from(root.querySelectorAll<HTMLButtonElement>("button[data-date]"));
  if (!title || !days.length) return () => {};
  const field = root.querySelector<HTMLInputElement>('input[type="hidden"]');
  const range = root.getAttribute("data-mode") === "range";
  const first = Number(root.getAttribute("data-week-start") || 1);
  const lang = root.getAttribute("lang") || document.documentElement.lang || "en";
  const inWords = new Intl.DateTimeFormat(lang, { month: "long", year: "numeric" });
  const inFull = new Intl.DateTimeFormat(lang, { dateStyle: "full" });
  const inShort = new Intl.DateTimeFormat(lang, { day: "numeric", month: "short", year: "numeric" });
  const two = (n: number) => String(n).padStart(2, "0");
  const iso = (date: Date) => date.getFullYear() + "-" + two(date.getMonth() + 1) + "-" + two(date.getDate());
  const parse = (text: string) => {
    const part = text.split("-").map(Number);
    return new Date(part[0], (part[1] || 1) - 1, part[2] || 1);
  };
  const today = root.getAttribute("data-today") || iso(new Date());
  const min = root.getAttribute("data-min") || "";
  const max = root.getAttribute("data-max") || "";
  let from = root.getAttribute("data-from") || "";
  let to = root.getAttribute("data-to") || "";
  let month = parse((root.getAttribute("data-month") || from || today).slice(0, 7));
  const draw = (focus?: string) => {
    const lead = (month.getDay() - first + 7) % 7;
    const keys = days.map((_, i) => iso(new Date(month.getFullYear(), month.getMonth(), 1 - lead + i)));
    const inside = (key: string) => key.slice(0, 7) === iso(month).slice(0, 7);
    // the one day the Tab key reaches: the chosen one, or today, or the first of the month
    const reach = focus || (from && inside(from) ? from : inside(today) ? today : iso(month));
    title.textContent = inWords.format(month);
    days.forEach((day, i) => {
      const key = keys[i];
      const cell = day.parentElement as HTMLElement;
      const outside = !inside(key);
      const week = i - (i % 7);
      // a week with no day of this month is not shown
      cell.hidden = !inside(keys[week]) && !inside(keys[week + 6]);
      day.setAttribute("data-date", key);
      day.setAttribute("aria-label", inFull.format(parse(key)));
      day.textContent = String(Number(key.slice(8)));
      day.toggleAttribute("data-outside", outside);
      day.setAttribute("aria-pressed", String(!outside && (key === from || key === to)));
      if (key === today) day.setAttribute("aria-current", "date");
      else day.removeAttribute("aria-current");
      day.disabled = (min !== "" && key < min) || (max !== "" && key > max);
      day.tabIndex = key === reach ? 0 : -1;
      const band = !outside && from && to && from !== to ? (key === from ? "start" : key === to ? "end" : key > from && key < to ? "middle" : "") : "";
      if (band) cell.setAttribute("data-range", band);
      else cell.removeAttribute("data-range");
    });
    if (focus) {
      const day = days.find((one) => one.getAttribute("data-date") === focus);
      if (day) day.focus();
    }
  };
  const commit = () => {
    const value = range ? (from && to ? from + "/" + to : "") : from;
    root.setAttribute("data-from", from);
    root.setAttribute("data-to", to);
    if (field) field.value = value;
    const output = document.getElementById(root.getAttribute("data-output") || "");
    if (output) {
      const words = [from, to].filter(Boolean).map((key) => inShort.format(parse(key)));
      output.textContent = words.length ? words.join(" to ") : output.getAttribute("data-placeholder") || "";
    }
    root.dispatchEvent(new CustomEvent("calendar:change", { bubbles: true, detail: value }));
    return value;
  };
  root.addEventListener(
    "click",
    (event) => {
      const target = event.target as HTMLElement;
      const turn = target.closest<HTMLElement>("[data-calendar-step]");
      if (turn) {
        month = new Date(month.getFullYear(), month.getMonth() + Number(turn.getAttribute("data-calendar-step")), 1);
        draw();
        return;
      }
      if (target.closest("[data-calendar-clear]")) {
        from = "";
        to = "";
        commit();
        draw();
        return;
      }
      const day = target.closest<HTMLButtonElement>("button[data-date]");
      if (!day || day.disabled) return;
      const key = day.getAttribute("data-date") || "";
      if (!range || !from || to) {
        from = key;
        to = "";
      } else if (key < from) {
        to = from;
        from = key;
      } else to = key;
      if (key.slice(0, 7) !== iso(month).slice(0, 7)) month = parse(key.slice(0, 7));
      const value = commit();
      draw(key);
      const over = root.closest<HTMLElement>("[popover]");
      if (over && value && over.matches(":popover-open")) over.hidePopover();
    },
    { signal: off.signal },
  );
  root.addEventListener(
    "keydown",
    (event) => {
      const day = (event.target as HTMLElement).closest<HTMLButtonElement>("button[data-date]");
      if (!day) return;
      const at = parse(day.getAttribute("data-date") || today);
      const inWeek = (at.getDay() - first + 7) % 7;
      const by =
        event.key === "ArrowLeft" ? -1
        : event.key === "ArrowRight" ? 1
        : event.key === "ArrowUp" ? -7
        : event.key === "ArrowDown" ? 7
        : event.key === "Home" ? -inWeek
        : event.key === "End" ? 6 - inWeek
        : 0;
      const months = event.key === "PageUp" ? -1 : event.key === "PageDown" ? 1 : 0;
      if (!by && !months) return;
      event.preventDefault();
      const next = new Date(at.getFullYear(), at.getMonth() + months, at.getDate() + by);
      const key = iso(next);
      if ((min !== "" && key < min) || (max !== "" && key > max)) return;
      if (key.slice(0, 7) !== iso(month).slice(0, 7)) month = new Date(next.getFullYear(), next.getMonth(), 1);
      draw(key);
    },
    { signal: off.signal },
  );
  draw();
  return () => off.abort();
}

export const behaviours = { calendar };

const two = (n: number) => String(n).padStart(2, "0");
const iso = (date: Date) => `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
const parse = (text: string) => {
  const part = text.split("-").map(Number);
  return new Date(part[0], (part[1] || 1) - 1, part[2] || 1);
};

const surfaces = {
  card: "rounded-[calc(var(--radius)*1.6)] bg-card p-4 shadow-[inset_0_0_0_1px_var(--border)]",
  floating: "rounded-[calc(var(--radius)*1.6)] bg-card p-4 shadow-tk-float",
  plain: "",
};

const round =
  "grid size-7 shrink-0 cursor-pointer place-items-center rounded-full bg-foreground/11 text-muted-foreground outline-offset-2 outline-ring transition-colors hover:text-foreground focus-visible:outline-2";

/**
 * A month of days: 36px each, the chosen one in ink, today with a ring. Dates are written
 * 2026-12-28. `mode="range"` takes a first and a last day (defaultValue is then a pair).
 * `name` sends the value with a form; `output` names an element that shows it in words.
 * Its children stand in a foot under the days (a button with data-calendar-clear empties it).
 */
export function Calendar({
  mode = "single",
  defaultValue,
  month,
  today,
  min,
  max,
  weekStart = 1,
  name,
  output,
  variant = "card",
  label = "Calendar",
  lang = "en",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  mode?: "single" | "range";
  defaultValue?: string | [string, string];
  /** The month shown first, 2026-12. Without it: the chosen day's month, or this month. */
  month?: string;
  /** The day marked as today. Without it: the day the page is opened. */
  today?: string;
  min?: string;
  max?: string;
  /** The first day of the week: 1 is Monday, 0 is Sunday. */
  weekStart?: number;
  name?: string;
  output?: string;
  variant?: keyof typeof surfaces;
  label?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => calendar(ref.current!), []);
  const from = (Array.isArray(defaultValue) ? defaultValue[0] : defaultValue) ?? "";
  const to = Array.isArray(defaultValue) ? defaultValue[1] : "";
  const now = today ?? iso(new Date());
  const shown = parse((month ?? (from || now)).slice(0, 7));
  const lead = (shown.getDay() - weekStart + 7) % 7;
  const keys = Array.from({ length: 42 }, (_, i) => iso(new Date(shown.getFullYear(), shown.getMonth(), 1 - lead + i)));
  const inside = (key: string) => key.slice(0, 7) === iso(shown).slice(0, 7);
  const reach = from && inside(from) ? from : inside(now) ? now : iso(shown);
  const inFull = new Intl.DateTimeFormat(lang, { dateStyle: "full" });
  const weekday = new Intl.DateTimeFormat(lang, { weekday: "short" });
  return (
    <div
      ref={ref}
      data-tk="calendar"
      data-mode={mode}
      data-month={iso(shown).slice(0, 7)}
      data-from={from}
      data-to={to}
      data-today={today}
      data-min={min}
      data-max={max}
      data-week-start={weekStart}
      data-output={output}
      role="group"
      aria-label={label}
      lang={lang}
      className={cn(
        "grid w-75 max-w-full gap-3 text-left [--calendar-band:color-mix(in_oklab,var(--foreground)_7%,transparent)] [--calendar-today:color-mix(in_oklab,var(--foreground)_24%,transparent)]",
        surfaces[variant],
        className,
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-3 pl-2">
        <p data-calendar-title="" aria-live="polite" className="font-heading text-xl/[1.2] tracking-[-0.01em] text-foreground">
          {new Intl.DateTimeFormat(lang, { month: "long", year: "numeric" }).format(shown)}
        </p>
        <span className="flex gap-1.5">
          <button type="button" data-calendar-step="-1" aria-label="Month before" className={round}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
              <path d="m15 6-6 6 6 6" />
            </svg>
          </button>
          <button type="button" data-calendar-step="1" aria-label="Month after" className={round}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </button>
        </span>
      </div>
      <div className="grid grid-cols-7 gap-y-0.5">
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i} aria-hidden="true" className="grid h-7 place-items-center text-xs/4 font-medium text-tk-faint">
            {weekday.format(new Date(2024, 0, 1 + ((weekStart + 6) % 7) + i)).slice(0, 2)}
          </span>
        ))}
        {keys.map((key, i) => {
          const outside = !inside(key);
          const week = i - (i % 7);
          const band = !outside && from && to && from !== to ? (key === from ? "start" : key === to ? "end" : key > from && key < to ? "middle" : "") : "";
          return (
            <span
              key={i}
              hidden={!inside(keys[week]) && !inside(keys[week + 6])}
              data-range={band || undefined}
              className="grid data-[range=end]:bg-[linear-gradient(to_left,transparent_50%,var(--calendar-band)_50%)] data-[range=middle]:bg-(--calendar-band) data-[range=start]:bg-[linear-gradient(to_right,transparent_50%,var(--calendar-band)_50%)]"
            >
              <button
                type="button"
                data-date={key}
                data-outside={outside ? "" : undefined}
                aria-label={inFull.format(parse(key))}
                aria-pressed={!outside && (key === from || key === to)}
                aria-current={key === today ? "date" : undefined}
                disabled={(min != null && key < min) || (max != null && key > max)}
                tabIndex={key === reach ? 0 : -1}
                className="grid h-9 w-full cursor-pointer place-items-center rounded-(--radius) text-sm/5 font-medium text-foreground tabular-nums outline-offset-2 outline-ring transition-colors hover:bg-foreground/7 focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-40 aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-[current=date]:font-semibold aria-[current=date]:shadow-[inset_0_0_0_1px_var(--calendar-today)] data-outside:text-tk-faint"
              >
                {Number(key.slice(8))}
              </button>
            </span>
          );
        })}
      </div>
      {children != null && <div className="flex justify-end gap-2 border-t border-border pt-3">{children}</div>}
      {name && <input type="hidden" name={name} defaultValue={mode === "range" ? (from && to ? `${from}/${to}` : "") : from} />}
    </div>
  );
}
