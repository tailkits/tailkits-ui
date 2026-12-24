"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * What the combobox does, as plain DOM (the copied HTML carries this same function): typing
 * narrows the list, the arrow keys move through it, Enter or a click chooses, Esc and leaving the
 * field close it and put the chosen words back. The value goes to the hidden field, and the root
 * sends "combobox:change" with it.
 */
function combobox(root: HTMLElement) {
  const off = new AbortController();
  const input = root.querySelector<HTMLInputElement>('input[role="combobox"]');
  const tray = root.querySelector<HTMLElement>("[data-tray]");
  if (!input || !tray) return () => {};
  const field = root.querySelector<HTMLInputElement>('input[type="hidden"]');
  const none = root.querySelector<HTMLElement>("[data-empty]");
  const options = () => Array.from(tray.querySelectorAll<HTMLElement>('[role="option"]'));
  const shown = () => options().filter((option) => !option.hidden);
  const words = (option: HTMLElement) => (option.textContent || "").trim();
  const chosen = () => options().find((option) => option.getAttribute("aria-selected") === "true") || null;
  let active: HTMLElement | null = null;
  const point = (option: HTMLElement | null) => {
    if (active) active.removeAttribute("data-active");
    active = option;
    if (!option) {
      input.removeAttribute("aria-activedescendant");
      return;
    }
    option.setAttribute("data-active", "");
    input.setAttribute("aria-activedescendant", option.id);
    option.scrollIntoView({ block: "nearest" });
  };
  const narrow = (typed: string) => {
    const text = typed.trim().toLowerCase();
    for (const option of options()) option.hidden = text !== "" && !words(option).toLowerCase().includes(text);
    if (none) none.hidden = shown().length > 0;
  };
  const isOpen = () => !tray.hidden;
  const open = () => {
    tray.hidden = false;
    input.setAttribute("aria-expanded", "true");
  };
  const close = () => {
    tray.hidden = true;
    input.setAttribute("aria-expanded", "false");
    point(null);
  };
  const choose = (option: HTMLElement | null) => {
    for (const other of options()) other.setAttribute("aria-selected", String(other === option));
    const value = option ? option.getAttribute("data-value") || words(option) : "";
    input.value = option ? words(option) : "";
    if (field) field.value = value;
    close();
    root.dispatchEvent(new CustomEvent("combobox:change", { bubbles: true, detail: value }));
  };
  input.addEventListener(
    "input",
    () => {
      narrow(input.value);
      open();
      point(shown()[0] || null);
    },
    { signal: off.signal },
  );
  input.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (!isOpen()) {
          narrow("");
          open();
          point(chosen() || shown()[0] || null);
          return;
        }
        const all = shown();
        const at = active ? all.indexOf(active) : -1;
        point(all[(at + (event.key === "ArrowDown" ? 1 : all.length - 1)) % all.length] || null);
      } else if (event.key === "Enter" && isOpen() && active) {
        event.preventDefault();
        choose(active);
      } else if (event.key === "Escape" && isOpen()) {
        event.preventDefault();
        close();
        const now = chosen();
        input.value = now ? words(now) : "";
      }
    },
    { signal: off.signal },
  );
  // leaving the field: nothing typed takes the choice away, anything else puts the chosen words back
  input.addEventListener(
    "blur",
    () => {
      if (input.value.trim() === "" && chosen()) choose(null);
      else {
        const now = chosen();
        input.value = now ? words(now) : "";
        close();
      }
    },
    { signal: off.signal },
  );
  root.addEventListener(
    "mousedown",
    (event) => {
      const target = event.target as HTMLElement;
      if (target === input) {
        if (!isOpen()) {
          narrow("");
          open();
          point(chosen());
        }
        return;
      }
      // a press anywhere else in the part keeps the cursor in the field
      event.preventDefault();
      input.focus();
      const option = target.closest<HTMLElement>('[role="option"]');
      if (option) choose(option);
      else if (!tray.contains(target)) {
        if (isOpen()) close();
        else {
          narrow("");
          open();
          point(chosen());
        }
      }
    },
    { signal: off.signal },
  );
  return () => off.abort();
}

/**
 * What the tags field does, as plain DOM: Enter or a comma turns what is typed into a tag,
 * Backspace in the empty field takes the last one away, a tag's cross takes that one away. The
 * tags go to the hidden field with commas between, and the root sends "tags:change".
 */
function tags(root: HTMLElement) {
  const off = new AbortController();
  const input = root.querySelector<HTMLInputElement>('input:not([type="hidden"])');
  const model = root.querySelector<HTMLElement>("[data-tag-model]");
  if (!input || !model) return () => {};
  const field = root.querySelector<HTMLInputElement>('input[type="hidden"]');
  const all = () => Array.from(root.querySelectorAll<HTMLElement>("[data-tag]:not([hidden])"));
  const sync = () => {
    const value = all()
      .map((tag) => tag.getAttribute("data-tag"))
      .join(",");
    if (field) field.value = value;
    root.dispatchEvent(new CustomEvent("tags:change", { bubbles: true, detail: value }));
  };
  const add = (typed: string) => {
    let changed = false;
    for (const part of typed.split(",")) {
      const word = part.trim();
      if (!word || all().some((tag) => (tag.getAttribute("data-tag") || "").toLowerCase() === word.toLowerCase())) continue;
      const tag = model.cloneNode(true) as HTMLElement;
      tag.removeAttribute("data-tag-model");
      tag.setAttribute("data-tag", word);
      tag.hidden = false;
      const text = tag.querySelector("[data-tag-text]");
      if (text) text.textContent = word;
      const cross = tag.querySelector("button");
      if (cross) cross.setAttribute("aria-label", "Remove " + word);
      model.before(tag);
      changed = true;
    }
    input.value = "";
    if (changed) sync();
  };
  // a tag is put away, not taken out of the page: the ones the page came with stay where React left them
  const remove = (tag: HTMLElement) => {
    tag.hidden = true;
    tag.removeAttribute("data-tag");
    sync();
  };
  input.addEventListener(
    "keydown",
    (event) => {
      if ((event.key === "Enter" || event.key === ",") && input.value.trim()) {
        event.preventDefault();
        add(input.value);
      } else if (event.key === "Backspace" && input.value === "") {
        const last = all().pop();
        if (last) remove(last);
      }
    },
    { signal: off.signal },
  );
  input.addEventListener("input", () => (input.value.includes(",") ? add(input.value) : undefined), { signal: off.signal });
  input.addEventListener("blur", () => add(input.value), { signal: off.signal });
  root.addEventListener(
    "click",
    (event) => {
      const target = event.target as HTMLElement;
      const cross = target.closest("button");
      const tag = cross ? cross.closest<HTMLElement>("[data-tag]") : null;
      if (tag) remove(tag);
      if (tag || target === root.firstElementChild) input.focus();
    },
    { signal: off.signal },
  );
  return () => off.abort();
}

export const behaviours = { combobox, tags };

const box =
  "flex min-w-0 cursor-text items-center rounded-(--radius) bg-card text-sm/5 font-medium text-foreground shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] has-[input:disabled]:bg-foreground/7 has-[input:focus-visible]:shadow-[inset_0_0_0_1.5px_var(--foreground)] has-aria-invalid:shadow-[inset_0_0_0_1.5px_var(--destructive)]";
const bare = "min-w-0 flex-auto appearance-none bg-transparent text-sm/5 font-medium text-foreground outline-none placeholder:text-tk-faint placeholder:opacity-100 disabled:cursor-not-allowed disabled:text-tk-faint";

type Option = string | { value: string; label: string };

/**
 * A field that narrows a list as you type. `options` are words, or { value, label } when the
 * value sent differs from the words shown. `name` sends the chosen value with a form.
 */
export function Combobox({
  id,
  options,
  defaultValue,
  name,
  icon,
  empty = "Nothing matches",
  listLabel = "Options",
  open = false,
  className,
  ...props
}: Omit<React.ComponentProps<"input">, "defaultValue" | "children" | "id"> & {
  id: string;
  options: Option[];
  defaultValue?: string;
  icon?: React.ReactNode;
  empty?: string;
  listLabel?: string;
  /** Shown open from the start, for a picture. */
  open?: boolean;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => combobox(ref.current!), []);
  const all = options.map((option) => (typeof option === "string" ? { value: option, label: option } : option));
  const chosen = all.find((option) => option.value === defaultValue);
  return (
    <div ref={ref} data-tk="combobox" className={cn("relative min-w-0", className)}>
      <div className={cn(box, "gap-2 px-3 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-tk-faint")}>
        {icon}
        <input
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          autoComplete="off"
          defaultValue={chosen?.label}
          className={cn(bare, "py-2.5")}
          {...props}
        />
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="m8 9 4-4 4 4M8 15l4 4 4-4" />
        </svg>
      </div>
      <div data-tray="" hidden={!open} className="absolute inset-x-0 top-full z-20 mt-2 rounded-[calc(var(--radius)*1.4)] bg-card p-1 shadow-tk-float">
        <ul id={`${id}-list`} role="listbox" aria-label={listLabel} className="m-0 max-h-60 list-none overflow-y-auto p-0">
          {all.map((option, i) => (
            <li
              key={option.value}
              id={`${id}-option-${i}`}
              role="option"
              data-value={option.value}
              aria-selected={option.value === defaultValue}
              className="group/option flex cursor-pointer items-center gap-2.5 rounded-(--radius) px-3 py-2 text-sm/5 font-medium text-tk-nav-ink hover:bg-foreground/7 hover:text-foreground aria-selected:text-foreground data-active:bg-foreground/7 data-active:text-foreground"
            >
              {option.label}
              <svg
                aria-hidden="true"
                viewBox="-1 -1 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="ml-auto hidden size-4 shrink-0 group-aria-selected/option:block"
              >
                <path d="M3.5 8.5l3 3 6-7" />
              </svg>
            </li>
          ))}
        </ul>
        <p data-empty="" hidden className="px-3 py-2 text-sm/5 text-tk-faint">
          {empty}
        </p>
      </div>
      {name && <input type="hidden" name={name} defaultValue={chosen?.value ?? ""} />}
    </div>
  );
}

function Tag({ word, model = false }: { word: string; model?: boolean }) {
  return (
    <span
      {...(model ? { "data-tag-model": "", hidden: true } : { "data-tag": word })}
      className="inline-flex h-6 items-center gap-1 rounded-full bg-foreground/7 py-0.5 pr-1.5 pl-2 text-sm/5 font-medium whitespace-nowrap text-foreground"
    >
      <span data-tag-text="">{word}</span>
      <button
        type="button"
        aria-label={`Remove ${word}`}
        className="grid cursor-pointer place-items-center rounded-full text-tk-faint outline-offset-1 outline-ring hover:text-foreground focus-visible:outline-2"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-3">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </span>
  );
}

/** A field that holds several words as tags. Enter or a comma makes a tag. `name` sends them with a form, commas between. */
export function TagsInput({
  defaultValue = [],
  name,
  className,
  ...props
}: Omit<React.ComponentProps<"input">, "defaultValue" | "children"> & { defaultValue?: string[] }) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => tags(ref.current!), []);
  return (
    <div ref={ref} data-tk="tags" className={cn("min-w-0", className)}>
      <div className={cn(box, "flex-wrap gap-1.5 p-2")}>
        {defaultValue.map((word) => (
          <Tag key={word} word={word} />
        ))}
        <Tag word="" model />
        <input type="text" autoComplete="off" className={cn(bare, "min-w-24 flex-[1_1_6rem] py-0.5 pl-1")} {...props} />
      </div>
      {name && <input type="hidden" name={name} defaultValue={defaultValue.join(",")} />}
    </div>
  );
}
