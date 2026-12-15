"use client";

import { type CSSProperties, useEffect, useRef } from "react";

// What the section does when it is used: plain JavaScript, the same as in the HTML version.
// It is not rendered as a <script>: React would not run it in the browser. The component runs
// it once, when the section is on the page.
const script = `
(function () {
  var TK = '[data-tk-section="bento-grid-3"]',
    tk = document.currentScript;
  while (tk && !(tk.hasAttribute && tk.hasAttribute("data-tk-section")))
    tk = tk.previousElementSibling;
  if (tk) {
    if (!tk.getAttribute("data-tk-id"))
      tk.setAttribute("data-tk-id", Math.random().toString(36).slice(2));
    TK = '[data-tk-id="' + tk.getAttribute("data-tk-id") + '"]';
  }
  (function () {
    function all(sel, root) {
      return Array.prototype.slice.call(
        (root || document).querySelectorAll(sel),
      );
    }
    function copy(text, done) {
      function old() {
        try {
          var ta = document.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          var ok = document.execCommand("copy");
          document.body.removeChild(ta);
          return ok;
        } catch (e) {
          return false;
        }
      }
      if (navigator.clipboard && navigator.clipboard.writeText)
        navigator.clipboard.writeText(text).then(
          function () {
            done(true);
          },
          function () {
            done(old());
          },
        );
      else done(old());
    }
    all("" + TK + " [data-copy-text]").forEach(function (b) {
      var label = b.querySelector("span"),
        first = label.textContent,
        t;
      b.addEventListener("click", function () {
        copy(b.getAttribute("data-copy-text"), function (ok) {
          label.textContent = ok ? "Copied" : "Select and copy it";
          clearTimeout(t);
          t = setTimeout(function () {
            label.textContent = first;
          }, 2200);
        });
      });
    });
    all("" + TK + " [data-flip]").forEach(function (b) {
      b.addEventListener("click", function () {
        var on = b.getAttribute("aria-checked") !== "true";
        b.setAttribute("aria-checked", on ? "true" : "false");
        b.closest(".bt").classList.toggle("kt-ink", on);
      });
    });
  })();
})();
`;

export default function BentoGrid3() {
  const section = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // The script looks for its section in the element before it, so it goes right after the
    // section, as in the HTML, and leaves again once it has run. The mark keeps it to one run.
    const root = section.current;
    if (root && !root.dataset.tkReady) {
      root.dataset.tkReady = "true";
      const tag = document.createElement("script");
      tag.textContent = script;
      root.after(tag);
      tag.remove();
    }
  }, []);
  return (
    <div
      ref={section}
      className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g1:#9bd3bd] [--g2:#8394c5] dark:[--g1:#2a604b] dark:[--g2:#2c395e] @min-[860px]/hero:dark:[--g1:#2a604b] @min-[860px]/hero:dark:[--g2:#2c395e] antialiased"
      data-tk-section="bento-grid-3"
    >
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="grid gap-4 justify-items-start @min-[860px]/hero:gap-5">
          <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
            Theming
          </span>
          <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
            Change the brand, keep the page
          </h2>
          <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
            Every section reads its colours, type and spacing from one file.
            Change that file and the whole site follows.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-8 @min-[860px]/hero:grid-cols-12 @min-[860px]/hero:gap-4 @min-[860px]/hero:mt-12 @min-[860px]/hero:auto-rows-[minmax(var(--rh,172px),auto)]">
          <article
            className="bt col-span-2 relative flex flex-col gap-2 min-w-0 overflow-hidden shadow-none p-5 rounded-[calc(var(--radius)*1.8)] [background:radial-gradient(80%_70%_at_0%_0%,var(--g1)_0%,transparent_72%),radial-gradient(80%_80%_at_100%_100%,var(--g2)_0%,transparent_72%),var(--g0,var(--mute))] @min-[860px]/hero:col-[var(--cs,auto)_/_span_var(--c,4)] @min-[860px]/hero:row-[var(--rs,auto)_/_span_var(--r,1)] @min-[860px]/hero:p-7 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]"
            style={{ "--c": "6", "--r": "2" } as CSSProperties}
          >
            <span className="inline-flex items-center gap-1 flex-none h-6 text-sm/5 font-medium whitespace-nowrap bg-primary text-primary-foreground shadow-none py-0.5 px-2 rounded-full [place-self:flex-start_start]">
              New in 2.0
            </span>
            <h3
              className="font-heading text-balance tracking-[-0.02em] text-[24px] leading-[1.15] font-normal text-foreground @min-[860px]/hero:text-[30px]"
              style={{ marginTop: "8px" }}
            >
              One theme file for every section
            </h3>
            <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty">
              Import your colours and fonts once. Light and dark values travel
              together.
            </p>
            <div className="flex-auto h-47.5 min-h-[150px] mt-3 -mr-5 -mb-5 overflow-hidden rounded-tl-[calc(var(--radius)*1.2)] rounded-tr-none rounded-br-none rounded-bl-none @min-[860px]/hero:h-auto @min-[860px]/hero:mt-4 @min-[860px]/hero:-mr-7 @min-[860px]/hero:-mb-7 @min-[860px]/hero:rounded-tl-[calc(var(--radius)*1.6)]">
              <img
                className="max-w-none relative place-items-center w-[190%] aspect-[16/10] shadow-none bg-tk-ph-bg bg-none h-full object-cover object-[left_top] rounded-tl-[calc(var(--radius)*1.2)] rounded-tr-none rounded-br-none rounded-bl-none [border-top:1px_solid_var(--tk-ph-line)] [border-left:1px_solid_var(--tk-ph-line)] @min-[860px]/hero:w-[130%] @min-[860px]/hero:rounded-tl-[calc(var(--radius)*1.6)]"
                src="https://tailkits.com/ui/v2/shots/12-orders.webp"
                alt="Demo screen: an orders table"
                width="1920"
                height="1200"
                decoding="async"
              />
            </div>
          </article>
          <article
            className="bt col-span-1 relative flex flex-col gap-2 min-w-0 overflow-hidden bg-card shadow-[inset_0_0_0_1px_var(--border)] p-5 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:col-[var(--cs,auto)_/_span_var(--c,4)] @min-[860px]/hero:row-[var(--rs,auto)_/_span_var(--r,1)] @min-[860px]/hero:p-7 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]"
            style={{ "--c": "3", "--r": "1" } as CSSProperties}
          >
            <svg
              className="flex-none w-6 h-6 stroke-current mb-2 text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] @min-[860px]/hero:w-7 @min-[860px]/hero:h-7 @min-[860px]/hero:mb-3"
              aria-hidden="true"
              viewBox="0 0 20 20"
            >
              <path d="M10 3l7 3.500-7 3.500-7-3.500z" />
              <path d="M3 10l7 3.500 7-3.500M3 13.500l7 3.500 7-3.500" />
            </svg>
            <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              Tokens, not hex codes
            </h3>
            <p className="text-[14px] leading-[1.55] text-muted-foreground">
              Sections never name a colour. They ask the theme for one.
            </p>
          </article>
          <article
            className="bt col-span-1 relative flex flex-col gap-2 min-w-0 overflow-hidden bg-card shadow-[inset_0_0_0_1px_var(--border)] p-5 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:col-[var(--cs,auto)_/_span_var(--c,4)] @min-[860px]/hero:row-[var(--rs,auto)_/_span_var(--r,1)] @min-[860px]/hero:p-7 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]"
            style={{ "--c": "3", "--r": "1" } as CSSProperties}
          >
            <svg
              className="flex-none w-6 h-6 stroke-current mb-2 text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] @min-[860px]/hero:w-7 @min-[860px]/hero:h-7 @min-[860px]/hero:mb-3"
              aria-hidden="true"
              viewBox="0 0 20 20"
            >
              <path d="M10 2.500l1.600 4.400 4.400 1.600-4.400 1.600L10 14.500l-1.600-4.400L4 8.500l4.400-1.600z" />
              <path d="M15.500 13.500v3M14 15h3" />
            </svg>
            <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              Light and dark
            </h3>
            <p className="text-[14px] leading-[1.55] text-muted-foreground">
              Each token has two values, so dark mode is not a second design.
            </p>
          </article>
          <article
            className="bt col-span-1 relative flex flex-col gap-2 min-w-0 overflow-hidden bg-card shadow-[inset_0_0_0_1px_var(--border)] p-5 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:col-[var(--cs,auto)_/_span_var(--c,4)] @min-[860px]/hero:row-[var(--rs,auto)_/_span_var(--r,1)] @min-[860px]/hero:p-7 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]"
            style={{ "--c": "3", "--r": "1" } as CSSProperties}
          >
            <svg
              className="flex-none w-6 h-6 stroke-current mb-2 text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] @min-[860px]/hero:w-7 @min-[860px]/hero:h-7 @min-[860px]/hero:mb-3"
              aria-hidden="true"
              viewBox="0 0 20 20"
            >
              <path d="M7 5.500 2.500 10 7 14.500M13 5.500l4.500 4.500-4.500 4.500" />
            </svg>
            <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              HTML and React
            </h3>
            <p className="text-[14px] leading-[1.55] text-muted-foreground">
              The same blocks in both, with the same class names.
            </p>
          </article>
          <article
            className="bt col-span-1 relative flex flex-col gap-2 min-w-0 overflow-hidden bg-card shadow-[inset_0_0_0_1px_var(--border)] p-5 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:col-[var(--cs,auto)_/_span_var(--c,4)] @min-[860px]/hero:row-[var(--rs,auto)_/_span_var(--r,1)] @min-[860px]/hero:p-7 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]"
            style={{ "--c": "3", "--r": "1" } as CSSProperties}
          >
            <svg
              className="flex-none w-6 h-6 stroke-current mb-2 text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] @min-[860px]/hero:w-7 @min-[860px]/hero:h-7 @min-[860px]/hero:mb-3"
              aria-hidden="true"
              viewBox="0 0 20 20"
            >
              <circle cx="10" cy="10" r="7.5" />
              <path d="M10 5.800V10l2.800 1.800" />
            </svg>
            <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              Motion that waits
            </h3>
            <p className="text-[14px] leading-[1.55] text-muted-foreground">
              Animations stand still when a visitor asks for less motion.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
