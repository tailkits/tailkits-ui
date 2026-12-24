"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * What the upload field does, as plain DOM (the copied HTML carries this same function): files
 * that are chosen or dropped get a row each, with their size; a file over data-max-size (bytes)
 * gets a row that says so and is left out of the field; a row's cross takes the file away. The
 * field always holds exactly the files the list shows, so a form sends those.
 */
function fileUpload(root: HTMLElement) {
  const off = new AbortController();
  const input = root.querySelector<HTMLInputElement>('input[type="file"]');
  const list = root.querySelector<HTMLElement>("[data-files]");
  const model = root.querySelector<HTMLElement>("[data-file-model]");
  const zone = root.querySelector<HTMLElement>("[data-dropzone]");
  if (!input || !list || !model) return () => {};
  const most = Number(root.getAttribute("data-max-size") || 0);
  const size = (bytes: number) => (bytes < 1024 * 1024 ? Math.max(1, Math.round(bytes / 1024)) + " KB" : (bytes / 1024 / 1024).toFixed(1) + " MB");
  let kept: File[] = [];
  const draw = () => {
    list.querySelectorAll("[data-file]:not([data-file-model])").forEach((row) => row.remove());
    const sent = new DataTransfer();
    kept.forEach((file, index) => {
      const large = most > 0 && file.size > most;
      if (!large) sent.items.add(file);
      const row = model.cloneNode(true) as HTMLElement;
      row.removeAttribute("data-file-model");
      row.setAttribute("data-file", String(index));
      row.toggleAttribute("data-error", large);
      row.hidden = false;
      const name = row.querySelector("[data-file-name]");
      if (name) name.textContent = file.name;
      const meta = row.querySelector("[data-file-meta]");
      if (meta) meta.textContent = large ? "Larger than " + size(most) : size(file.size);
      const cross = row.querySelector("button");
      if (cross) cross.setAttribute("aria-label", "Remove " + file.name);
      list.appendChild(row);
    });
    list.hidden = kept.length === 0;
    input.files = sent.files;
    root.dispatchEvent(new CustomEvent("files:change", { bubbles: true, detail: Array.from(sent.files) }));
  };
  const take = (files: FileList | null) => {
    const more = Array.from(files || []);
    if (!more.length) return;
    kept = input.multiple ? kept.concat(more) : more.slice(0, 1);
    draw();
  };
  input.addEventListener("change", () => take(input.files), { signal: off.signal });
  list.addEventListener(
    "click",
    (event) => {
      const cross = (event.target as HTMLElement).closest("button");
      const row = cross ? cross.closest<HTMLElement>("[data-file]") : null;
      if (!row) return;
      kept.splice(Number(row.getAttribute("data-file")), 1);
      draw();
      input.focus();
    },
    { signal: off.signal },
  );
  if (zone) {
    zone.addEventListener(
      "dragover",
      (event) => {
        event.preventDefault();
        zone.setAttribute("data-over", "");
      },
      { signal: off.signal },
    );
    zone.addEventListener("dragleave", () => zone.removeAttribute("data-over"), { signal: off.signal });
    zone.addEventListener(
      "drop",
      (event) => {
        event.preventDefault();
        zone.removeAttribute("data-over");
        take(event.dataTransfer ? event.dataTransfer.files : null);
      },
      { signal: off.signal },
    );
  }
  return () => off.abort();
}

export const behaviours = { "file-upload": fileUpload };

/**
 * A place to drop files, and a row for each one below it. What it says is its children
 * (FileUploadText, FileUploadNote). `maxSize` is in bytes; `multiple` takes several files.
 */
export function FileUpload({
  id,
  maxSize,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "id"> & { id: string; maxSize?: number }) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => fileUpload(ref.current!), []);
  return (
    <div ref={ref} data-tk="file-upload" data-max-size={maxSize} className={cn("grid min-w-0 gap-3", className)}>
      <label
        htmlFor={id}
        data-dropzone=""
        className="grid cursor-pointer justify-items-center gap-2.5 rounded-[calc(var(--radius)*1.6)] border border-dashed border-tk-ph-line bg-tk-ph-bg px-4 py-6 text-center outline-offset-2 outline-ring transition-colors has-focus-visible:outline-2 data-over:border-foreground data-over:bg-foreground/7"
      >
        <span aria-hidden="true" className="grid size-10 place-items-center rounded-[calc(var(--radius)*1.2)] bg-foreground/7 text-foreground">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-[18px]">
            <path d="M12 16V5M8 9l4-4 4 4M5 19h14" />
          </svg>
        </span>
        {children}
        <input id={id} type="file" className="sr-only" {...props} />
      </label>
      <ul data-files="" hidden className="m-0 grid list-none gap-3 p-0">
        <FileRow name="" meta="" model />
      </ul>
    </div>
  );
}

/** The dropzone's line. Underline the word that opens the file window: <u>browse</u>. */
export function FileUploadText({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("text-sm/5 font-medium text-foreground [&_u]:font-semibold [&_u]:underline-offset-[3px]", className)} {...props} />;
}

export function FileUploadNote({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("-mt-1.5 text-sm/5 text-tk-faint", className)} {...props} />;
}

/**
 * A file's row: its name and size, a bar while it is sent (`progress`, 0 to 100), or what went
 * wrong (`error`). Use it in a <ul> for files your own code sends.
 */
export function FileRow({
  name,
  meta,
  progress,
  error,
  model = false,
  className,
  ...props
}: React.ComponentProps<"li"> & { name: string; meta?: string; progress?: number; error?: string; model?: boolean }) {
  return (
    <li
      data-file=""
      {...(model ? { "data-file-model": "", hidden: true } : {})}
      data-error={error ? "" : undefined}
      className={cn(
        "group/file flex items-center gap-3 rounded-[calc(var(--radius)*1.4)] py-2.5 pr-2 pl-2.5 text-left shadow-[inset_0_0_0_1px_var(--border)] data-error:shadow-[inset_0_0_0_1px_var(--destructive)]",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-(--radius) bg-foreground/7 text-foreground">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-4">
          <path d="M6.5 3H14l5 5v11.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5v-15A1.5 1.5 0 0 1 6.5 3zM14 3v5h5" />
        </svg>
      </span>
      <span className="grid min-w-0 flex-auto">
        <span data-file-name="" className="truncate text-sm/5 font-medium text-foreground">
          {name}
        </span>
        {progress != null ? (
          <span
            role="progressbar"
            aria-label={`${name}, sent`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="mt-1.5 mb-0.5 block h-1 rounded-full bg-foreground/11"
          >
            <span className="block h-1 rounded-full bg-primary" style={{ width: `${progress}%` }} />
          </span>
        ) : (
          <span data-file-meta="" className="text-xs/4 text-tk-faint group-data-error/file:font-medium group-data-error/file:text-destructive">
            {error || meta}
          </span>
        )}
      </span>
      {progress != null ? (
        <span className="text-xs/4 text-tk-faint tabular-nums">{progress}%</span>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-[18px] shrink-0 text-tk-good group-data-error/file:hidden"
        >
          <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12.5l2.8 2.8L16 9.5" />
        </svg>
      )}
      <button
        type="button"
        aria-label={`Remove ${name}`}
        className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-[calc(var(--radius)*0.7)] text-muted-foreground outline-offset-1 outline-ring transition-colors hover:bg-foreground/7 hover:text-foreground focus-visible:outline-2"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="size-4">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </li>
  );
}
