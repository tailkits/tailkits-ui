"use client";

import { useEffect, useRef } from "react";

// What the section does when it is used: plain JavaScript, the same as in the HTML version.
// It is not rendered as a <script>: React would not run it in the browser. The component runs
// it once, when the section is on the page.
const script = `
(function () {
  var TK = '[data-tk-section="faq-8"]',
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
    all("" + TK + " .fq-tabs").forEach(function (group) {
      var btns = all("[data-tab]", group),
        root = group.closest(".fq");
      btns.forEach(function (b) {
        b.addEventListener("click", function () {
          btns.forEach(function (o) {
            o.setAttribute("aria-pressed", o === b ? "true" : "false");
          });
          all("[data-panel]", root).forEach(function (p) {
            p.hidden =
              p.getAttribute("data-panel") !== b.getAttribute("data-tab");
          });
        });
      });
    });
    all("" + TK + " [data-faq-list]").forEach(function (list) {
      var root = list.closest(".fq"),
        input = root.querySelector("[data-faq-search]"),
        chips = all("[data-cat]", root.querySelector(".fq-chips")),
        none = root.querySelector("[data-faq-none]");
      var cat = "";
      function apply() {
        var q = (input.value || "").trim().toLowerCase(),
          shown = 0;
        all(".fq-item", list).forEach(function (it) {
          var ok =
            (!cat || it.getAttribute("data-cat") === cat) &&
            (!q || it.textContent.toLowerCase().indexOf(q) !== -1);
          it.hidden = !ok;
          if (ok) shown++;
        });
        none.hidden = shown > 0;
      }
      input.addEventListener("input", apply);
      chips.forEach(function (b) {
        b.addEventListener("click", function () {
          cat = b.getAttribute("data-cat");
          chips.forEach(function (o) {
            o.setAttribute("aria-pressed", o === b ? "true" : "false");
          });
          apply();
        });
      });
    });
    // one open question per list, also where the name attribute on details is not supported
    all("" + TK + " details.fq-item").forEach(function (d) {
      d.addEventListener("toggle", function () {
        if (!d.open) return;
        all('details.fq-item[name="' + d.getAttribute("name") + '"]').forEach(
          function (o) {
            if (o !== d) o.open = false;
          },
        );
      });
    });
  })();
})();
`;

export default function Faq8() {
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
      className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] antialiased"
      data-tk-section="faq-8"
    >
      <section className="fq relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="grid gap-4 justify-items-start @min-[860px]/hero:gap-5">
          <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
            FAQ
          </span>
          <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
            Six answers, no clicking
          </h2>
          <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
            The questions we hear most, with the whole answer on the page.
          </p>
        </div>
        <div className="mt-7 grid gap-0 [border-top:1px_solid_var(--foreground)] @min-[860px]/hero:mt-10 @min-[860px]/hero:gap-x-16 @min-[860px]/hero:grid-cols-2">
          <div className="grid gap-2 content-start py-5 [border-bottom:1px_solid_var(--border)] @min-[860px]/hero:py-7">
            <h3 className="font-sans text-pretty tracking-[-0.01em] text-[16px] leading-[1.4] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              What is included in SaaS Landings?
            </h3>
            <p className="max-w-[46em] text-[14px] leading-[1.6] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
              More than 200 landing page sections, each with its design file and
              its code. They are made to drop into an existing project, so your
              time goes into the product and not into the page.
            </p>
          </div>
          <div className="grid gap-2 content-start py-5 [border-bottom:1px_solid_var(--border)] @min-[860px]/hero:py-7">
            <h3 className="font-sans text-pretty tracking-[-0.01em] text-[16px] leading-[1.4] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              Can I customize the landing page sections to match my brand?
            </h3>
            <p className="max-w-[46em] text-[14px] leading-[1.6] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
              Yes. Colours, type and corner radius come from one theme file, so
              a change there reaches every section. Each section is also plain
              markup you can edit by hand.
            </p>
          </div>
          <div className="grid gap-2 content-start py-5 [border-bottom:1px_solid_var(--border)] @min-[860px]/hero:py-7">
            <h3 className="font-sans text-pretty tracking-[-0.01em] text-[16px] leading-[1.4] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              How can I use the code sources?
            </h3>
            <p className="max-w-[46em] text-[14px] leading-[1.6] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
              Copy a section from the library into your project, or pull it in
              from the command line. Nothing is installed at runtime and nothing
              checks your account during a build.
            </p>
          </div>
          <div className="grid gap-2 content-start py-5 [border-bottom:1px_solid_var(--border)] @min-[860px]/hero:py-7">
            <h3 className="font-sans text-pretty tracking-[-0.01em] text-[16px] leading-[1.4] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              Are the landing page sections responsive?
            </h3>
            <p className="max-w-[46em] text-[14px] leading-[1.6] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
              Every section is built for a phone first and then widened for
              tablet and desktop. Each one is checked at 390, 768 and 1280
              pixels before it ships.
            </p>
          </div>
          <div className="grid gap-2 content-start py-5 [border-bottom:1px_solid_var(--border)] @min-[860px]/hero:py-7">
            <h3 className="font-sans text-pretty tracking-[-0.01em] text-[16px] leading-[1.4] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              Can I use these sections in multiple projects?
            </h3>
            <p className="max-w-[46em] text-[14px] leading-[1.6] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
              Yes, in as many of your own and your clients’ projects as you
              like. The one thing the licence does not allow is reselling the
              sections themselves.
            </p>
          </div>
          <div className="grid gap-2 content-start py-5 [border-bottom:1px_solid_var(--border)] @min-[860px]/hero:py-7">
            <h3 className="font-sans text-pretty tracking-[-0.01em] text-[16px] leading-[1.4] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              Is there a dark mode?
            </h3>
            <p className="max-w-[46em] text-[14px] leading-[1.6] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
              Every section ships with a light and a dark version that share one
              set of tokens.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
