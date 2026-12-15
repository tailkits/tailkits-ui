"use client";

import { useEffect, useRef } from "react";

// What the section does when it is used: plain JavaScript, the same as in the HTML version.
// It is not rendered as a <script>: React would not run it in the browser. The component runs
// it once, when the section is on the page.
const script = `
(function () {
  var TK = '[data-tk-section="cookie-banner-1"]',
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
    // Placement. Here the gradient field stands for your page, so the banner has something to sit on in a
    // preview. On a real page fix the banner to the window instead:
    //   1. on the outermost <div>, replace "relative" with "fixed inset-x-0 bottom-0 z-50 pointer-events-none"
    //      and "bg-background" with "bg-transparent";
    //   2. on the element with the class "ck-stage", remove its min-h-[...] classes and its [background:...] class;
    //   3. add "pointer-events-auto" to the elements with data-ck and data-ck-after, so the page beside the
    //      banner stays clickable.
    // For a dialog in the middle of the window (the one with switches): in step 1 "fixed inset-0 z-50", and
    // "overflow-y-auto" in place of "overflow-hidden"; in step 2 "min-h-full" in place of the min-h class and a
    // scrim such as "bg-black/40" in place of the background; and hide the whole section once a choice is made,
    // since the scrim covers the page while it is there.
    // Nothing is remembered here: the line marked "a choice is made" is where to store it (a cookie,
    // localStorage) and to load or hold back your tags.
    all("" + TK + " .ck-stage").forEach(function (st) {
      var box = st.querySelector("[data-ck]"),
        aft = st.querySelector("[data-ck-after]"),
        open = st.querySelector("[data-ck-open]"),
        said = st.querySelector("[data-ck-said]");
      all("[data-ck-switch]", st).forEach(function (s) {
        s.addEventListener("click", function () {
          s.setAttribute(
            "aria-pressed",
            s.getAttribute("aria-pressed") === "true" ? "false" : "true",
          );
        });
      });
      all("[data-ck-choice]", st).forEach(function (b) {
        b.addEventListener("click", function () {
          var t = b.getAttribute("data-ck-choice");
          if (t === "saved") {
            var on = all('[data-ck-switch][aria-pressed="true"]', st).map(
              function (s) {
                return s.getAttribute("data-ck-switch");
              },
            );
            t =
              "Saved: necessary" +
              (on.length ? ", " + on.join(", ") : " only") +
              ".";
          }
          // a choice is made: t says which
          box.hidden = true;
          aft.hidden = false;
          said.textContent = t;
          open.focus();
        });
      });
      open.addEventListener("click", function () {
        box.hidden = false;
        aft.hidden = true;
        var first = box.querySelector("button");
        if (first) first.focus();
      });
    });
  })();
})();
`;

export default function CookieBanner1() {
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
      className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g0:#efece4] [--g1:#c8b8a0] [--g2:#90b0a0] dark:[--g0:#201d17] dark:[--g1:#5c4c2c] dark:[--g2:#1e4c3c] @min-[860px]/hero:dark:[--g0:#201d17] @min-[860px]/hero:dark:[--g1:#5c4c2c] @min-[860px]/hero:dark:[--g2:#1e4c3c] antialiased"
      data-tk-section="cookie-banner-1"
    >
      <section
        className="ck-stage relative grid min-h-[440px] overflow-hidden p-3 [background:radial-gradient(70%_60%_at_0%_0%,var(--g1)_0%,transparent_72%),radial-gradient(70%_60%_at_100%_100%,var(--g2)_0%,transparent_72%),var(--g0)] @min-[860px]/hero:min-h-[520px] @min-[860px]/hero:py-6 @min-[860px]/hero:px-[max(1.5rem,calc(50%_-_38.5rem))]"
        aria-label="Cookie consent"
      >
        <div
          className="bg-card shadow-tk-float grid gap-4 self-end p-5 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:gap-10 @min-[860px]/hero:px-6 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_auto] @min-[860px]/hero:items-center @min-[860px]/hero:rounded-[calc(var(--radius)*2)]"
          data-ck=""
        >
          <div className="grid grid-cols-[auto_minmax(0px,1fr)] gap-y-1 gap-x-3.5 items-start">
            <span className="grid place-items-center flex-none w-10 h-10 shadow-none text-foreground row-[1_/_3] rounded-[calc(var(--radius)*1.2)] [background-color:var(--mute)]">
              <svg
                className="flex-none w-5 h-5 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                aria-hidden="true"
                viewBox="0 0 20 20"
              >
                <path d="M10 2.500a7.500 7.500 0 1 0 7.500 7.500 3 3 0 0 1-3.500-3.500A3 3 0 0 1 10 2.500z" />
                <circle
                  cx="7.500"
                  cy="9"
                  r=".9"
                  fill="currentColor"
                  stroke="none"
                />
                <circle
                  cx="11"
                  cy="13"
                  r=".9"
                  fill="currentColor"
                  stroke="none"
                />
                <circle
                  cx="7"
                  cy="13.300"
                  r=".7"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </span>
            <h2 className="font-sans text-balance tracking-[-0.02em] text-base/6 font-semibold text-foreground">
              We use cookies
            </h2>
            <p className="text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:max-w-[46em]">
              A few keep you signed in. With your yes, others count visits so we
              know which pages help.{" "}
              <a
                className="text-foreground underline font-semibold underline-offset-[3px] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                href="#"
              >
                Cookie policy
              </a>
            </p>
          </div>
          <div className="grid grid-cols-[1fr_1fr] gap-2 @min-[860px]/hero:flex">
            <button
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer text-secondary-foreground shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] not-italic py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              type="button"
              data-ck-choice="You opened the settings."
            >
              Settings
            </button>
            <button
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer text-secondary-foreground shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] not-italic py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              type="button"
              data-ck-choice="You rejected the optional cookies."
            >
              Reject
            </button>
            <button
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer text-primary-foreground not-italic py-2.5 px-4 rounded-(--radius) [grid-area:1_/_1_/_auto_/_-1] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              type="button"
              data-ck-choice="You accepted all cookies."
            >
              Accept all
            </button>
          </div>
        </div>
        <div
          className="flex flex-wrap items-center gap-2.5 text-sm/5 text-muted-foreground [place-self:end_start]"
          data-ck-after=""
          hidden
        >
          <button
            className="inline-flex items-center gap-1.5 flex-none h-7 text-sm/5 font-medium whitespace-nowrap bg-card text-foreground shadow-[inset_0_0_0_1px_var(--border)] cursor-pointer not-italic pt-1 pr-3 pb-1 pl-2 rounded-full focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            type="button"
            data-ck-open=""
          >
            <svg
              className="flex-none w-4 h-4 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
              aria-hidden="true"
              viewBox="0 0 20 20"
            >
              <path d="M10 2.500a7.500 7.500 0 1 0 7.500 7.500 3 3 0 0 1-3.500-3.500A3 3 0 0 1 10 2.500z" />
              <circle
                cx="7.500"
                cy="9"
                r=".9"
                fill="currentColor"
                stroke="none"
              />
              <circle
                cx="11"
                cy="13"
                r=".9"
                fill="currentColor"
                stroke="none"
              />
              <circle
                cx="7"
                cy="13.300"
                r=".7"
                fill="currentColor"
                stroke="none"
              />
            </svg>
            Cookie settings
          </button>
          <span role="status" data-ck-said="" />
        </div>
      </section>
    </div>
  );
}
