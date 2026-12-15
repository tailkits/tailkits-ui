"use client";

import { useEffect, useRef } from "react";

// What the section does when it is used: plain JavaScript, the same as in the HTML version.
// It is not rendered as a <script>: React would not run it in the browser. The component runs
// it once, when the section is on the page.
const script = `
(function () {
  var TK = '[data-tk-section="pricing-1"]',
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
    all("" + TK + " .pr").forEach(function (sec) {
      function cycle(c) {
        sec.setAttribute("data-cycle", c);
        all("[data-m]", sec).forEach(function (el) {
          el.textContent = el.getAttribute(c === "a" ? "data-a" : "data-m");
        });
        all(".pr-sw[data-bill]", sec).forEach(function (b) {
          b.setAttribute("aria-checked", c === "a" ? "true" : "false");
        });
        all("[data-cycle-set]", sec).forEach(function (b) {
          b.setAttribute(
            "aria-pressed",
            b.getAttribute("data-cycle-set") === c ? "true" : "false",
          );
        });
      }
      all(".pr-sw[data-bill]", sec).forEach(function (b) {
        b.addEventListener("click", function () {
          cycle(b.getAttribute("aria-checked") === "true" ? "m" : "a");
        });
      });
      all("[data-cycle-set]", sec).forEach(function (b) {
        b.addEventListener("click", function () {
          cycle(b.getAttribute("data-cycle-set"));
        });
      });
      all("[data-pick]", sec).forEach(function (b) {
        b.addEventListener("click", function () {
          sec
            .querySelector(".p11__wrap")
            .setAttribute("data-plan", b.getAttribute("data-pick"));
          all("[data-pick]", sec).forEach(function (o) {
            o.setAttribute("aria-pressed", o === b ? "true" : "false");
          });
        });
      });
      var range = sec.querySelector(".pr-range");
      if (range) {
        var tiers = [
          [5, 20],
          [10, 36],
          [25, 80],
          [50, 140],
          [100, 240],
        ];
        var seats = sec.querySelector("[data-seats]"),
          total = sec.querySelector("[data-total]"),
          rate = sec.querySelector("[data-rate]");
        var slide = function () {
          var t = tiers[Number(range.value)] || tiers[2];
          range.style.setProperty("--f", String(Number(range.value) / 4));
          range.setAttribute("aria-valuetext", t[0] + " seats");
          seats.textContent = t[0];
          total.textContent = "$" + t[1];
          rate.textContent = "$" + (t[1] / t[0]).toFixed(2);
        };
        range.addEventListener("input", slide);
        slide();
      }
      var adds = all(".pr-sw[data-add]", sec);
      if (adds.length) {
        var box = sec.querySelector("[data-base]"),
          sum = sec.querySelector("[data-sum]");
        var add = function () {
          var t = Number(box.getAttribute("data-base"));
          adds.forEach(function (b) {
            var on = b.getAttribute("aria-checked") === "true";
            var line = sec.querySelector(
              '[data-line="' + b.getAttribute("data-k") + '"]',
            );
            if (line) line.hidden = !on;
            if (on) t += Number(b.getAttribute("data-add"));
          });
          sum.textContent = "$" + t;
        };
        adds.forEach(function (b) {
          b.addEventListener("click", function () {
            b.setAttribute(
              "aria-checked",
              b.getAttribute("aria-checked") === "true" ? "false" : "true",
            );
            add();
          });
        });
        add();
      }
    });
  })();
})();
`;

export default function Pricing1() {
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
      className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--success:#2c6a46] [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g1:#cdd494] [--g2:#e8b48c] dark:[--success:#9ad4ae] dark:[--g1:#4a5220] dark:[--g2:#6e4020] @min-[860px]/hero:dark:[--success:#9ad4ae] @min-[860px]/hero:dark:[--g1:#4a5220] @min-[860px]/hero:dark:[--g2:#6e4020] antialiased"
      data-tk-section="pricing-1"
    >
      <section
        className="pr group relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22"
        data-cycle="a"
      >
        <div
          className="absolute -z-1 inset-0 [background:radial-gradient(90%_30%_at_16%_100%,var(--g1)_0%,transparent_72%),radial-gradient(90%_28%_at_92%_100%,var(--g2)_0%,transparent_72%)] @min-[860px]/hero:[background:radial-gradient(40%_58%_at_26%_100%,var(--g1)_0%,transparent_70%),radial-gradient(40%_52%_at_74%_106%,var(--g2)_0%,transparent_72%)]"
          aria-hidden="true"
        />
        <div className="grid gap-4 justify-items-center text-center @min-[860px]/hero:gap-5">
          <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
            Get full access
          </span>
          <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
            Simple solution. One price.
          </h2>
          <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
            Everything in saaslandings for one flat price. No tiers to compare
            and no seats to count.
          </p>
        </div>
        <div className="mt-8 grid gap-6 bg-card shadow-tk-float py-6 px-5 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:mt-12 @min-[860px]/hero:gap-0 @min-[860px]/hero:grid-cols-[minmax(0px,5fr)_minmax(0px,7fr)] @min-[860px]/hero:items-center @min-[860px]/hero:w-[min(920px,100%)] @min-[860px]/hero:mx-auto @min-[860px]/hero:p-10 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]">
          <div className="grid gap-4 justify-items-center text-center @min-[860px]/hero:pr-10">
            <div className="grid gap-2 content-start">
              <p className="flex flex-wrap items-baseline gap-y-0.5 gap-x-2">
                <span
                  className="font-heading font-normal text-[36px] leading-[40px] tracking-[-0.02em] text-foreground [font-variant-numeric:lining-nums_tabular-nums]"
                  data-m="$35"
                  data-a="$28"
                >
                  $28
                </span>
                <span className="text-base/6 text-muted-foreground">
                  / month
                </span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-sm/5 text-muted-foreground justify-center">
              <span className="m group-data-[cycle=m]:text-foreground">
                monthly
              </span>
              <button
                className="pr-sw group relative flex-none w-11 h-6 cursor-pointer leading-[normal] rounded-full [background:color-mix(in_srgb,var(--foreground)_24%,transparent)] [transition:background-color_0.15s] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] aria-[checked=true]:bg-foreground"
                type="button"
                data-bill=""
                role="switch"
                aria-checked="true"
                aria-label="Annual billing"
              >
                {" "}
                <i className="absolute top-0.5 left-0.5 w-5 h-5 shadow-[0px_1px_2px_rgba(0,0,0,0.32)] rounded-full [background:rgb(255,255,255)] [transition:transform_0.15s] group-aria-[checked=true]:bg-background group-aria-[checked=true]:[transform:translateX(20px)]" />
              </button>
              <span className="a group-data-[cycle=a]:text-foreground">
                annually
              </span>
              <span className="inline-flex items-center text-sm/5 font-medium whitespace-nowrap text-foreground bg-card shadow-[inset_0_0_0_1px_var(--border)] py-0.5 px-2 rounded-full">
                save 20%
              </span>
            </div>
          </div>
          <ul className="grid gap-2.5 content-start pt-6 list-none text-sm/5 text-muted-foreground [border-top:1px_solid_var(--border)] @min-[860px]/hero:gap-y-3 @min-[860px]/hero:gap-x-8 @min-[860px]/hero:pt-0 @min-[860px]/hero:pl-10 @min-[860px]/hero:grid-flow-col @min-[860px]/hero:grid-rows-[repeat(5,auto)] @min-[860px]/hero:auto-cols-[1fr] @min-[860px]/hero:[border-top:0px] @min-[860px]/hero:[border-left:1px_solid_var(--border)]">
            <li className="flex items-start gap-2.5 min-w-0">
              <svg
                className="flex-none w-4 h-4 mt-0.5 text-foreground"
                aria-hidden="true"
                viewBox="0 0 16 16"
              >
                <path
                  d="M3.5 8.5l3 3 6-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Unlimited projects</span>
            </li>
            <li className="flex items-start gap-2.5 min-w-0">
              <svg
                className="flex-none w-4 h-4 mt-0.5 text-foreground"
                aria-hidden="true"
                viewBox="0 0 16 16"
              >
                <path
                  d="M3.5 8.5l3 3 6-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Advanced analytics</span>
            </li>
            <li className="flex items-start gap-2.5 min-w-0">
              <svg
                className="flex-none w-4 h-4 mt-0.5 text-foreground"
                aria-hidden="true"
                viewBox="0 0 16 16"
              >
                <path
                  d="M3.5 8.5l3 3 6-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Integrations</span>
            </li>
            <li className="flex items-start gap-2.5 min-w-0">
              <svg
                className="flex-none w-4 h-4 mt-0.5 text-foreground"
                aria-hidden="true"
                viewBox="0 0 16 16"
              >
                <path
                  d="M3.5 8.5l3 3 6-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Figma files</span>
            </li>
            <li className="flex items-start gap-2.5 min-w-0">
              <svg
                className="flex-none w-4 h-4 mt-0.5 text-foreground"
                aria-hidden="true"
                viewBox="0 0 16 16"
              >
                <path
                  d="M3.5 8.5l3 3 6-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Tailwind files</span>
            </li>
            <li className="flex items-start gap-2.5 min-w-0">
              <svg
                className="flex-none w-4 h-4 mt-0.5 text-foreground"
                aria-hidden="true"
                viewBox="0 0 16 16"
              >
                <path
                  d="M3.5 8.5l3 3 6-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Custom branding</span>
            </li>
            <li className="flex items-start gap-2.5 min-w-0">
              <svg
                className="flex-none w-4 h-4 mt-0.5 text-foreground"
                aria-hidden="true"
                viewBox="0 0 16 16"
              >
                <path
                  d="M3.5 8.5l3 3 6-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Customer support</span>
            </li>
            <li className="flex items-start gap-2.5 min-w-0">
              <svg
                className="flex-none w-4 h-4 mt-0.5 text-foreground"
                aria-hidden="true"
                viewBox="0 0 16 16"
              >
                <path
                  d="M3.5 8.5l3 3 6-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Data security</span>
            </li>
            <li className="flex items-start gap-2.5 min-w-0">
              <svg
                className="flex-none w-4 h-4 mt-0.5 text-foreground"
                aria-hidden="true"
                viewBox="0 0 16 16"
              >
                <path
                  d="M3.5 8.5l3 3 6-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Automated updates</span>
            </li>
            <li className="flex items-start gap-2.5 min-w-0">
              <svg
                className="flex-none w-4 h-4 mt-0.5 text-foreground"
                aria-hidden="true"
                viewBox="0 0 16 16"
              >
                <path
                  d="M3.5 8.5l3 3 6-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Access controls</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
