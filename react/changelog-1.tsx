"use client";

import { useEffect, useRef } from "react";

// What the section does when it is used: plain JavaScript, the same as in the HTML version.
// It is not rendered as a <script>: React would not run it in the browser. The component runs
// it once, when the section is on the page.
const script = `
(function () {
  var TK = '[data-tk-section="changelog-1"]',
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
    all("" + TK + " [data-filter]").forEach(function (root) {
      var tabs = all("[data-kind-tab]", root),
        items = all("[data-kind]", root),
        out = root.querySelector("[data-filter-count]"),
        word = root.getAttribute("data-filter");
      tabs.forEach(function (b) {
        b.addEventListener("click", function () {
          var kind = b.getAttribute("data-kind-tab"),
            shown = 0;
          tabs.forEach(function (o) {
            o.setAttribute("aria-pressed", o === b ? "true" : "false");
          });
          items.forEach(function (li) {
            var on = !kind || li.getAttribute("data-kind") === kind;
            li.hidden = !on;
            if (on) shown += 1;
          });
          if (out)
            out.textContent = kind
              ? "Showing " + shown + " of " + items.length + " " + word
              : "Showing all " + items.length + " " + word;
        });
      });
    });
    all("" + TK + " [data-thanks]").forEach(function (f) {
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var first = f.querySelector('input:not([type="checkbox"]), textarea');
        if (first && !first.value.trim()) {
          first.focus();
          return;
        }
        var out = f.parentNode.querySelector("[data-thanks-note]");
        if (out) {
          out.hidden = false;
          out.textContent = f.getAttribute("data-thanks");
        }
        all("input, textarea", f).forEach(function (i) {
          if (i.type !== "checkbox") i.value = "";
        });
      });
    });
    all("" + TK + " [data-more-releases]").forEach(function (b) {
      b.addEventListener("click", function () {
        all("[data-older]", b.closest("section")).forEach(function (a) {
          a.hidden = false;
        });
        b.parentNode.hidden = true;
      });
    });
  })();
})();
`;

export default function Changelog1() {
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
      data-tk-section="changelog-1"
    >
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="grid gap-5 @min-[860px]/hero:gap-8 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_auto] @min-[860px]/hero:items-end">
          <div className="grid gap-4 justify-items-start @min-[860px]/hero:gap-5">
            <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
              <svg
                className="w-3.5 h-3.5 opacity-70 flex-none stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                aria-hidden="true"
                viewBox="0 0 20 20"
              >
                <path d="M3 4h11v12.500H5a2 2 0 0 1-2-2zM14 8h3v6.500a2 2 0 0 1-2 2" />
                <path d="M6 7.500h5M6 10.500h5M6 13.500h3" />
              </svg>
              Changelog
            </span>
            <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
              What is new in Saaslandings
            </h2>
            <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
              Every new feature, improvement and fix, newest first. We ship
              about twice a month.
            </p>
          </div>
          <div>
            <div className="flex flex-wrap gap-3">
              <a
                className="text-primary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                href="#"
              >
                <svg
                  className="w-4 h-4 flex-none stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M5 13.500V9a5 5 0 0 1 10 0v4.500l1.500 1.500h-13zM8.500 17a1.600 1.600 0 0 0 3 0" />
                </svg>
                Subscribe
              </a>
              <a
                className="text-secondary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                href="#"
              >
                <svg
                  className="w-4 h-4 flex-none stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M4 4.500A11.500 11.500 0 0 1 15.500 16M4 9.500a6.500 6.500 0 0 1 6.500 6.500" />
                  <circle
                    cx="5"
                    cy="15"
                    r="1.200"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
                RSS
              </a>
            </div>
          </div>
        </div>
        <div className="h-[1px] mt-8 bg-border @min-[860px]/hero:mt-12" />
        <div data-releases="">
          <article className="grid gap-3 py-8 [border-bottom:1px_solid_var(--border)] @min-[860px]/hero:gap-8 @min-[860px]/hero:py-10 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_minmax(0px,3fr)]">
            <div className="flex items-center gap-3 @min-[860px]/hero:items-start @min-[860px]/hero:gap-2.5 @min-[860px]/hero:flex-col">
              <span className="inline-flex items-center gap-1 flex-none h-6 text-sm/5 font-medium whitespace-nowrap bg-card text-foreground shadow-[inset_0_0_0_1px_var(--border)] py-0.5 px-2 rounded-full">
                v3.4.0
              </span>
              <time
                className="text-sm/5 text-muted-foreground"
                dateTime="2027-09-14"
              >
                September 14, 2027
              </time>
            </div>
            <div>
              <h3 className="font-heading text-balance tracking-[-0.015em] text-[24px] leading-[1.2] font-normal text-foreground">
                Analytics without a cookie banner
              </h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-muted-foreground text-pretty max-w-[44em] @min-[860px]/hero:text-[16px]">
                See visits, sources and conversions for every section, counted
                without cookies or personal data. Nothing to add to your privacy
                policy.
              </p>
              <ul className="flex flex-wrap gap-2 mt-4 list-none">
                <li className="inline-flex items-center gap-1.5 text-sm/5 font-medium text-muted-foreground py-1 px-3 rounded-full [background-color:var(--mute)]">
                  <b className="font-semibold text-foreground">Added</b>
                  Privacy-first analytics
                </li>
                <li className="inline-flex items-center gap-1.5 text-sm/5 font-medium text-muted-foreground py-1 px-3 rounded-full [background-color:var(--mute)]">
                  <b className="font-semibold text-foreground">Added</b>
                  Conversion per section
                </li>
                <li className="inline-flex items-center gap-1.5 text-sm/5 font-medium text-muted-foreground py-1 px-3 rounded-full [background-color:var(--mute)]">
                  <b className="font-semibold text-foreground">Improved</b>
                  CSV export
                </li>
              </ul>
            </div>
          </article>
          <article className="grid gap-3 py-8 [border-bottom:1px_solid_var(--border)] @min-[860px]/hero:gap-8 @min-[860px]/hero:py-10 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_minmax(0px,3fr)]">
            <div className="flex items-center gap-3 @min-[860px]/hero:items-start @min-[860px]/hero:gap-2.5 @min-[860px]/hero:flex-col">
              <span className="inline-flex items-center gap-1 flex-none h-6 text-sm/5 font-medium whitespace-nowrap bg-card text-foreground shadow-[inset_0_0_0_1px_var(--border)] py-0.5 px-2 rounded-full">
                v3.3.1
              </span>
              <time
                className="text-sm/5 text-muted-foreground"
                dateTime="2027-08-30"
              >
                August 30, 2027
              </time>
            </div>
            <div>
              <h3 className="font-heading text-balance tracking-[-0.015em] text-[24px] leading-[1.2] font-normal text-foreground">
                A faster editor on long pages
              </h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-muted-foreground text-pretty max-w-[44em] @min-[860px]/hero:text-[16px]">
                Pages with more than forty sections now open in under a second,
                and dragging stays smooth on older laptops.
              </p>
              <ul className="flex flex-wrap gap-2 mt-4 list-none">
                <li className="inline-flex items-center gap-1.5 text-sm/5 font-medium text-muted-foreground py-1 px-3 rounded-full [background-color:var(--mute)]">
                  <b className="font-semibold text-foreground">Improved</b>
                  Editor speed
                </li>
                <li className="inline-flex items-center gap-1.5 text-sm/5 font-medium text-muted-foreground py-1 px-3 rounded-full [background-color:var(--mute)]">
                  <b className="font-semibold text-foreground">Fixed</b>
                  Drag handle in Firefox
                </li>
              </ul>
            </div>
          </article>
          <article className="grid gap-3 py-8 [border-bottom:1px_solid_var(--border)] @min-[860px]/hero:gap-8 @min-[860px]/hero:py-10 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_minmax(0px,3fr)]">
            <div className="flex items-center gap-3 @min-[860px]/hero:items-start @min-[860px]/hero:gap-2.5 @min-[860px]/hero:flex-col">
              <span className="inline-flex items-center gap-1 flex-none h-6 text-sm/5 font-medium whitespace-nowrap bg-card text-foreground shadow-[inset_0_0_0_1px_var(--border)] py-0.5 px-2 rounded-full">
                v3.3.0
              </span>
              <time
                className="text-sm/5 text-muted-foreground"
                dateTime="2027-08-11"
              >
                August 11, 2027
              </time>
            </div>
            <div>
              <h3 className="font-heading text-balance tracking-[-0.015em] text-[24px] leading-[1.2] font-normal text-foreground">
                Custom domains on every plan
              </h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-muted-foreground text-pretty max-w-[44em] @min-[860px]/hero:text-[16px]">
                Connect your own domain from the free plan up. Certificates are
                issued and renewed for you.
              </p>
              <ul className="flex flex-wrap gap-2 mt-4 list-none">
                <li className="inline-flex items-center gap-1.5 text-sm/5 font-medium text-muted-foreground py-1 px-3 rounded-full [background-color:var(--mute)]">
                  <b className="font-semibold text-foreground">Added</b>
                  Custom domains
                </li>
                <li className="inline-flex items-center gap-1.5 text-sm/5 font-medium text-muted-foreground py-1 px-3 rounded-full [background-color:var(--mute)]">
                  <b className="font-semibold text-foreground">Added</b>
                  Automatic HTTPS
                </li>
              </ul>
            </div>
          </article>
          <article
            className="grid gap-3 py-8 [border-bottom:1px_solid_var(--border)] @min-[860px]/hero:gap-8 @min-[860px]/hero:py-10 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_minmax(0px,3fr)]"
            hidden
            data-older=""
          >
            <div className="flex items-center gap-3 @min-[860px]/hero:items-start @min-[860px]/hero:gap-2.5 @min-[860px]/hero:flex-col">
              <span className="inline-flex items-center gap-1 flex-none h-6 text-sm/5 font-medium whitespace-nowrap bg-card text-foreground shadow-[inset_0_0_0_1px_var(--border)] py-0.5 px-2 rounded-full">
                v3.2.0
              </span>
              <time
                className="text-sm/5 text-muted-foreground"
                dateTime="2027-07-21"
              >
                July 21, 2027
              </time>
            </div>
            <div>
              <h3 className="font-heading text-balance tracking-[-0.015em] text-[24px] leading-[1.2] font-normal text-foreground">
                Pages in twelve languages
              </h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-muted-foreground text-pretty max-w-[44em] @min-[860px]/hero:text-[16px]">
                Write a page once and publish it in every language you sell in.
                Sections keep their layout when the words get longer.
              </p>
              <ul className="flex flex-wrap gap-2 mt-4 list-none">
                <li className="inline-flex items-center gap-1.5 text-sm/5 font-medium text-muted-foreground py-1 px-3 rounded-full [background-color:var(--mute)]">
                  <b className="font-semibold text-foreground">Added</b>
                  Localised pages
                </li>
                <li className="inline-flex items-center gap-1.5 text-sm/5 font-medium text-muted-foreground py-1 px-3 rounded-full [background-color:var(--mute)]">
                  <b className="font-semibold text-foreground">Improved</b>
                  Right-to-left layouts
                </li>
              </ul>
            </div>
          </article>
          <article
            className="grid gap-3 py-8 [border-bottom:1px_solid_var(--border)] @min-[860px]/hero:gap-8 @min-[860px]/hero:py-10 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_minmax(0px,3fr)]"
            hidden
            data-older=""
          >
            <div className="flex items-center gap-3 @min-[860px]/hero:items-start @min-[860px]/hero:gap-2.5 @min-[860px]/hero:flex-col">
              <span className="inline-flex items-center gap-1 flex-none h-6 text-sm/5 font-medium whitespace-nowrap bg-card text-foreground shadow-[inset_0_0_0_1px_var(--border)] py-0.5 px-2 rounded-full">
                v3.1.0
              </span>
              <time
                className="text-sm/5 text-muted-foreground"
                dateTime="2027-06-30"
              >
                June 30, 2027
              </time>
            </div>
            <div>
              <h3 className="font-heading text-balance tracking-[-0.015em] text-[24px] leading-[1.2] font-normal text-foreground">
                A/B tests on any section
              </h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-muted-foreground text-pretty max-w-[44em] @min-[860px]/hero:text-[16px]">
                Show two versions of a section, split the traffic and keep the
                one that converts.
              </p>
              <ul className="flex flex-wrap gap-2 mt-4 list-none">
                <li className="inline-flex items-center gap-1.5 text-sm/5 font-medium text-muted-foreground py-1 px-3 rounded-full [background-color:var(--mute)]">
                  <b className="font-semibold text-foreground">Added</b>
                  A/B tests
                </li>
                <li className="inline-flex items-center gap-1.5 text-sm/5 font-medium text-muted-foreground py-1 px-3 rounded-full [background-color:var(--mute)]">
                  <b className="font-semibold text-foreground">Added</b>
                  Automatic winner
                </li>
              </ul>
            </div>
          </article>
        </div>
        <div className="flex justify-center mt-6">
          <button
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer text-secondary-foreground shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] not-italic py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            type="button"
            data-more-releases=""
          >
            Load older releases
            <svg
              className="w-4 h-4 flex-none stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
              aria-hidden="true"
              viewBox="0 0 20 20"
            >
              <path d="M10 4v12M5.500 11.500 10 16l4.500-4.500" />
            </svg>
          </button>
        </div>
      </section>
    </div>
  );
}
