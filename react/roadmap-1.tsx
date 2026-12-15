"use client";

import { useEffect, useRef } from "react";

// What the section does when it is used: plain JavaScript, the same as in the HTML version.
// It is not rendered as a <script>: React would not run it in the browser. The component runs
// it once, when the section is on the page.
const script = `
(function () {
  var TK = '[data-tk-section="roadmap-1"]',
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
    function shares(list) {
      var vs = all("[data-vote]", list).map(function (b) {
          return Number(b.querySelector("span").textContent);
        }),
        top = Math.max.apply(null, vs.concat([1]));
      all("li", list).forEach(function (li, i) {
        var bar = li.querySelector(".o-bar");
        if (bar)
          bar.style.setProperty("--v", ((vs[i] * 100) / top).toFixed(1));
      });
    }
    function wire(b) {
      b.addEventListener("click", function () {
        var on = b.getAttribute("aria-pressed") !== "true",
          n = Number(b.getAttribute("data-vote")) + (on ? 1 : 0);
        b.setAttribute("aria-pressed", on ? "true" : "false");
        b.querySelector("span").textContent = n;
        var list = b.closest("[data-ideas]");
        if (list) shares(list);
      });
    }
    all("" + TK + " [data-vote]").forEach(wire);
    all("" + TK + " [data-more-releases]").forEach(function (b) {
      b.addEventListener("click", function () {
        all("[data-older]", b.closest(".kt")).forEach(function (a) {
          a.hidden = false;
        });
        b.parentNode.hidden = true;
      });
    });
    all("" + TK + " [data-idea-form]").forEach(function (f) {
      var input = f.querySelector("input"),
        list = f.closest(".kt").querySelector("[data-ideas]");
      f.addEventListener("submit", function () {
        var v = input.value.trim();
        if (!v) {
          input.focus();
          return;
        }
        var li = document.createElement("li"),
          btn = document.createElement("button"),
          box = document.createElement("div"),
          top = document.createElement("div"),
          h = document.createElement("h3"),
          tag = document.createElement("span"),
          p = document.createElement("p");
        btn.className = "o-vote";
        btn.type = "button";
        btn.setAttribute("aria-pressed", "true");
        btn.setAttribute("aria-label", "Upvote " + v);
        btn.setAttribute("data-vote", "0");
        btn.innerHTML =
          '<svg class="kt-i kt-i--s" aria-hidden="true" viewBox="0 0 20 20"><path d="M5.5 12.5 10 8l4.5 4.5"/></svg><span>1</span>';
        top.className = "o5__top";
        h.className = "o-t";
        h.textContent = v;
        tag.className = "kt-sm";
        tag.textContent = "New";
        p.textContent = "Sent just now. We will reply within a week.";
        top.appendChild(h);
        top.appendChild(tag);
        box.appendChild(top);
        box.appendChild(p);
        li.appendChild(btn);
        li.appendChild(box);
        list.appendChild(li);
        wire(btn);
        input.value = "";
      });
    });
  })();
})();
`;

export default function Roadmap1() {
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
      data-tk-section="roadmap-1"
    >
      <section className="kt relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="grid gap-5 @min-[860px]/hero:gap-8 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_auto] @min-[860px]/hero:items-end">
          <div className="grid gap-4 justify-items-start @min-[860px]/hero:gap-5">
            <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
              <svg
                className="kt-i w-3.5 h-3.5 opacity-70 flex-none stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                aria-hidden="true"
                viewBox="0 0 20 20"
              >
                <path d="M3 5.500l4.500-2 5 2 4.500-2v11l-4.500 2-5-2-4.500 2zM7.500 3.500v11M12.500 5.500v11" />
              </svg>
              Public roadmap
            </span>
            <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
              What we are building next
            </h2>
            <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
              Updated every Friday. Vote on a card to tell us what matters most
              to you.
            </p>
          </div>
          <div>
            <a
              className="text-primary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              <svg
                className="kt-i w-4 h-4 flex-none stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                aria-hidden="true"
                viewBox="0 0 20 20"
              >
                <path d="M10 4.5v11M4.5 10h11" />
              </svg>
              Suggest a feature
            </a>
          </div>
        </div>
        <div className="grid gap-4 mt-8 @min-[860px]/hero:gap-6 @min-[860px]/hero:mt-12 @min-[860px]/hero:grid-cols-3 @min-[860px]/hero:items-start">
          <section
            className="p-4 rounded-[calc(var(--radius)*2.2)] [background-color:var(--mute)] @min-[860px]/hero:p-5"
            aria-labelledby="o1-now"
          >
            <div className="flex items-center gap-3 px-1">
              <span className="grid place-items-center flex-none w-8 h-8 bg-card shadow-[inset_0_0_0_1px_var(--border)] text-foreground rounded-full">
                <svg
                  className="kt-i flex-none w-4 h-4 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M16 10a6 6 0 0 1-10.600 3.800M4 10a6 6 0 0 1 10.600-3.800" />
                  <path d="M15 3v3.500h-3.500M5 17v-3.500h3.500" />
                </svg>
              </span>
              <div>
                <h3
                  className="o-t font-sans text-balance tracking-[-0.01em] text-base/6 font-semibold text-foreground"
                  id="o1-now"
                >
                  Now
                </h3>
                <p className="text-sm/5 text-muted-foreground">
                  In progress this month
                </p>
              </div>
            </div>
            <ul className="grid gap-3 mt-4 list-none">
              <li className="flex items-start justify-between gap-3 bg-card shadow-[inset_0_0_0_1px_var(--border)] p-4 rounded-[calc(var(--radius)*1.6)]">
                <div>
                  <h4 className="o-t font-sans text-base/6 font-semibold text-foreground">
                    Custom domains
                  </h4>
                  <span className="kt-sm inline-flex items-center gap-1 flex-none h-6 text-sm/5 font-medium whitespace-nowrap text-muted-foreground shadow-none mt-2 py-0.5 px-2 rounded-full [background-color:var(--mute)]">
                    Publishing
                  </span>
                </div>
                <button
                  className="o-vote grid justify-items-center flex-none w-12 py-1.5 bg-card shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] text-foreground not-italic font-semibold text-sm/5 font-sans tabular-nums cursor-pointer rounded-[calc(var(--radius)*1.2)] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:[background-color:var(--mute)] aria-[pressed=true]:bg-primary aria-[pressed=true]:shadow-none aria-[pressed=true]:text-primary-foreground"
                  type="button"
                  aria-pressed="false"
                  aria-label="Upvote Custom domains"
                  data-vote="182"
                >
                  <svg
                    className="kt-i flex-none w-4 h-4 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M5.500 12.500 10 8l4.500 4.500" />
                  </svg>
                  <span>182</span>
                </button>
              </li>
              <li className="flex items-start justify-between gap-3 bg-card shadow-[inset_0_0_0_1px_var(--border)] p-4 rounded-[calc(var(--radius)*1.6)]">
                <div>
                  <h4 className="o-t font-sans text-base/6 font-semibold text-foreground">
                    Dark mode for every section
                  </h4>
                  <span className="kt-sm inline-flex items-center gap-1 flex-none h-6 text-sm/5 font-medium whitespace-nowrap text-muted-foreground shadow-none mt-2 py-0.5 px-2 rounded-full [background-color:var(--mute)]">
                    Design
                  </span>
                </div>
                <button
                  className="o-vote grid justify-items-center flex-none w-12 py-1.5 bg-card shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] text-foreground not-italic font-semibold text-sm/5 font-sans tabular-nums cursor-pointer rounded-[calc(var(--radius)*1.2)] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:[background-color:var(--mute)] aria-[pressed=true]:bg-primary aria-[pressed=true]:shadow-none aria-[pressed=true]:text-primary-foreground"
                  type="button"
                  aria-pressed="false"
                  aria-label="Upvote Dark mode for every section"
                  data-vote="164"
                >
                  <svg
                    className="kt-i flex-none w-4 h-4 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M5.500 12.500 10 8l4.500 4.500" />
                  </svg>
                  <span>164</span>
                </button>
              </li>
              <li className="flex items-start justify-between gap-3 bg-card shadow-[inset_0_0_0_1px_var(--border)] p-4 rounded-[calc(var(--radius)*1.6)]">
                <div>
                  <h4 className="o-t font-sans text-base/6 font-semibold text-foreground">
                    Faster image uploads
                  </h4>
                  <span className="kt-sm inline-flex items-center gap-1 flex-none h-6 text-sm/5 font-medium whitespace-nowrap text-muted-foreground shadow-none mt-2 py-0.5 px-2 rounded-full [background-color:var(--mute)]">
                    Editor
                  </span>
                </div>
                <button
                  className="o-vote grid justify-items-center flex-none w-12 py-1.5 bg-card shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] text-foreground not-italic font-semibold text-sm/5 font-sans tabular-nums cursor-pointer rounded-[calc(var(--radius)*1.2)] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:[background-color:var(--mute)] aria-[pressed=true]:bg-primary aria-[pressed=true]:shadow-none aria-[pressed=true]:text-primary-foreground"
                  type="button"
                  aria-pressed="false"
                  aria-label="Upvote Faster image uploads"
                  data-vote="97"
                >
                  <svg
                    className="kt-i flex-none w-4 h-4 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M5.500 12.500 10 8l4.500 4.500" />
                  </svg>
                  <span>97</span>
                </button>
              </li>
            </ul>
          </section>
          <section
            className="p-4 rounded-[calc(var(--radius)*2.2)] [background-color:var(--mute)] @min-[860px]/hero:p-5"
            aria-labelledby="o1-next"
          >
            <div className="flex items-center gap-3 px-1">
              <span className="grid place-items-center flex-none w-8 h-8 bg-card shadow-[inset_0_0_0_1px_var(--border)] text-foreground rounded-full">
                <svg
                  className="kt-i flex-none w-4 h-4 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <circle cx="10" cy="10" r="7.5" />
                  <path d="M10 5.800V10l2.800 1.800" />
                </svg>
              </span>
              <div>
                <h3
                  className="o-t font-sans text-balance tracking-[-0.01em] text-base/6 font-semibold text-foreground"
                  id="o1-next"
                >
                  Next
                </h3>
                <p className="text-sm/5 text-muted-foreground">
                  Planned for next quarter
                </p>
              </div>
            </div>
            <ul className="grid gap-3 mt-4 list-none">
              <li className="flex items-start justify-between gap-3 bg-card shadow-[inset_0_0_0_1px_var(--border)] p-4 rounded-[calc(var(--radius)*1.6)]">
                <div>
                  <h4 className="o-t font-sans text-base/6 font-semibold text-foreground">
                    A/B tests on any section
                  </h4>
                  <span className="kt-sm inline-flex items-center gap-1 flex-none h-6 text-sm/5 font-medium whitespace-nowrap text-muted-foreground shadow-none mt-2 py-0.5 px-2 rounded-full [background-color:var(--mute)]">
                    Growth
                  </span>
                </div>
                <button
                  className="o-vote grid justify-items-center flex-none w-12 py-1.5 bg-card shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] text-foreground not-italic font-semibold text-sm/5 font-sans tabular-nums cursor-pointer rounded-[calc(var(--radius)*1.2)] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:[background-color:var(--mute)] aria-[pressed=true]:bg-primary aria-[pressed=true]:shadow-none aria-[pressed=true]:text-primary-foreground"
                  type="button"
                  aria-pressed="false"
                  aria-label="Upvote A/B tests on any section"
                  data-vote="241"
                >
                  <svg
                    className="kt-i flex-none w-4 h-4 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M5.500 12.500 10 8l4.500 4.500" />
                  </svg>
                  <span>241</span>
                </button>
              </li>
              <li className="flex items-start justify-between gap-3 bg-card shadow-[inset_0_0_0_1px_var(--border)] p-4 rounded-[calc(var(--radius)*1.6)]">
                <div>
                  <h4 className="o-t font-sans text-base/6 font-semibold text-foreground">
                    Localised pages
                  </h4>
                  <span className="kt-sm inline-flex items-center gap-1 flex-none h-6 text-sm/5 font-medium whitespace-nowrap text-muted-foreground shadow-none mt-2 py-0.5 px-2 rounded-full [background-color:var(--mute)]">
                    Publishing
                  </span>
                </div>
                <button
                  className="o-vote grid justify-items-center flex-none w-12 py-1.5 bg-card shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] text-foreground not-italic font-semibold text-sm/5 font-sans tabular-nums cursor-pointer rounded-[calc(var(--radius)*1.2)] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:[background-color:var(--mute)] aria-[pressed=true]:bg-primary aria-[pressed=true]:shadow-none aria-[pressed=true]:text-primary-foreground"
                  type="button"
                  aria-pressed="false"
                  aria-label="Upvote Localised pages"
                  data-vote="128"
                >
                  <svg
                    className="kt-i flex-none w-4 h-4 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M5.500 12.500 10 8l4.500 4.500" />
                  </svg>
                  <span>128</span>
                </button>
              </li>
            </ul>
          </section>
          <section
            className="p-4 rounded-[calc(var(--radius)*2.2)] [background-color:var(--mute)] @min-[860px]/hero:p-5"
            aria-labelledby="o1-later"
          >
            <div className="flex items-center gap-3 px-1">
              <span className="grid place-items-center flex-none w-8 h-8 bg-card shadow-[inset_0_0_0_1px_var(--border)] text-foreground rounded-full">
                <svg
                  className="kt-i flex-none w-4 h-4 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M7.500 14.500h5M8.500 17h3M6.500 11.500a5 5 0 1 1 7 0c-.700.700-1 1.300-1 3h-5c0-1.700-.300-2.300-1-3z" />
                </svg>
              </span>
              <div>
                <h3
                  className="o-t font-sans text-balance tracking-[-0.01em] text-base/6 font-semibold text-foreground"
                  id="o1-later"
                >
                  Later
                </h3>
                <p className="text-sm/5 text-muted-foreground">
                  Exploring, not scheduled
                </p>
              </div>
            </div>
            <ul className="grid gap-3 mt-4 list-none">
              <li className="flex items-start justify-between gap-3 bg-card shadow-[inset_0_0_0_1px_var(--border)] p-4 rounded-[calc(var(--radius)*1.6)]">
                <div>
                  <h4 className="o-t font-sans text-base/6 font-semibold text-foreground">
                    Figma import
                  </h4>
                  <span className="kt-sm inline-flex items-center gap-1 flex-none h-6 text-sm/5 font-medium whitespace-nowrap text-muted-foreground shadow-none mt-2 py-0.5 px-2 rounded-full [background-color:var(--mute)]">
                    Design
                  </span>
                </div>
                <button
                  className="o-vote grid justify-items-center flex-none w-12 py-1.5 bg-card shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] text-foreground not-italic font-semibold text-sm/5 font-sans tabular-nums cursor-pointer rounded-[calc(var(--radius)*1.2)] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:[background-color:var(--mute)] aria-[pressed=true]:bg-primary aria-[pressed=true]:shadow-none aria-[pressed=true]:text-primary-foreground"
                  type="button"
                  aria-pressed="false"
                  aria-label="Upvote Figma import"
                  data-vote="310"
                >
                  <svg
                    className="kt-i flex-none w-4 h-4 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M5.500 12.500 10 8l4.500 4.500" />
                  </svg>
                  <span>310</span>
                </button>
              </li>
              <li className="flex items-start justify-between gap-3 bg-card shadow-[inset_0_0_0_1px_var(--border)] p-4 rounded-[calc(var(--radius)*1.6)]">
                <div>
                  <h4 className="o-t font-sans text-base/6 font-semibold text-foreground">
                    Self-hosted plan
                  </h4>
                  <span className="kt-sm inline-flex items-center gap-1 flex-none h-6 text-sm/5 font-medium whitespace-nowrap text-muted-foreground shadow-none mt-2 py-0.5 px-2 rounded-full [background-color:var(--mute)]">
                    Platform
                  </span>
                </div>
                <button
                  className="o-vote grid justify-items-center flex-none w-12 py-1.5 bg-card shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] text-foreground not-italic font-semibold text-sm/5 font-sans tabular-nums cursor-pointer rounded-[calc(var(--radius)*1.2)] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:[background-color:var(--mute)] aria-[pressed=true]:bg-primary aria-[pressed=true]:shadow-none aria-[pressed=true]:text-primary-foreground"
                  type="button"
                  aria-pressed="false"
                  aria-label="Upvote Self-hosted plan"
                  data-vote="76"
                >
                  <svg
                    className="kt-i flex-none w-4 h-4 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M5.500 12.500 10 8l4.500 4.500" />
                  </svg>
                  <span>76</span>
                </button>
              </li>
            </ul>
          </section>
        </div>
      </section>
    </div>
  );
}
