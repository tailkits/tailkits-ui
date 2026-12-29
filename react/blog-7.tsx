"use client";

import { useEffect, useRef } from "react";

// What the section does when it is used: plain JavaScript, the same as in the HTML version.
// It is not rendered as a <script>: React would not run it in the browser. The component runs
// it once, when the section is on the page.
const script = `
(function () {
  var TK = '[data-tk-section="blog-7"]',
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
    all("" + TK + " .bl-tabs").forEach(function (group) {
      var btns = all("[data-tab]", group);
      btns.forEach(function (b) {
        b.addEventListener("click", function () {
          btns.forEach(function (o) {
            o.setAttribute("aria-pressed", o === b ? "true" : "false");
          });
        });
      });
    });
    all("" + TK + " [data-rail]").forEach(function (b) {
      b.addEventListener("click", function () {
        var rail = b.closest(".bl").querySelector(".b11__rail"),
          card = rail.querySelector(".bl-card");
        var step =
          (card.getBoundingClientRect().width + 24) *
          Number(b.getAttribute("data-rail"));
        if (rail.scrollBy) rail.scrollBy({ left: step, behavior: "smooth" });
        else rail.scrollLeft += step;
      });
    });
  })();
})();
`;

export default function Blog7() {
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
      className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g0:#efeaea] [--g1:#e09060] [--g2:#9080c0] dark:[--g0:#201b1c] dark:[--g1:#743c14] dark:[--g2:#342a6c] @min-[860px]/hero:dark:[--g0:#201b1c] @min-[860px]/hero:dark:[--g1:#743c14] @min-[860px]/hero:dark:[--g2:#342a6c] antialiased"
      data-tk-section="blog-7"
    >
      <section className="bl relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="grid gap-4 justify-items-center text-center @min-[860px]/hero:gap-5">
          <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
            Blog
          </span>
          <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
            {"Design insights & tutorials"}
          </h2>
          <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
            Expert tips and creative inspiration for modern designers. Explore
            the latest design trends and techniques.
          </p>
        </div>
        <div className="grid gap-4 mt-8 @min-[860px]/hero:gap-y-6 @min-[860px]/hero:mt-12 @min-[860px]/hero:grid-cols-3">
          <article className="bl-card flex flex-col min-w-0 overflow-hidden bg-card shadow-[inset_0_0_0_1px_var(--border)] rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]">
            <div
              className="relative flex-none h-auto overflow-hidden aspect-[16/9] rounded-none [background-color:var(--g0)] bg-[image:radial-gradient(70%_110%_at_-4%_50%,var(--g2)_0%,transparent_70%),radial-gradient(70%_80%_at_100%_0%,var(--g1)_0%,transparent_70%)] [border-bottom:1px_solid_var(--border)] [background-origin:border-box]"
              aria-hidden="true"
            />
            <div className="flex flex-col flex-auto min-w-0 p-4 @min-[860px]/hero:p-5">
              <h3 className="font-heading text-pretty tracking-[-0.01em] text-[18px] leading-[1.3] font-normal text-foreground">
                <a
                  className="focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:underline hover:underline-offset-[3px]"
                  href="#"
                >
                  Mastering color theory in digital design
                </a>
              </h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-muted-foreground text-pretty">
                Discover how to use color psychology and harmonies.
              </p>
              <div className="grid flex-wrap items-center justify-start gap-1 mt-auto pt-4">
                <p className="flex flex-wrap items-center gap-y-1 gap-x-2.5 text-sm/5 text-muted-foreground tabular-nums">
                  <b className="font-medium text-foreground">by Sarah Chen</b>
                </p>
                <p className="flex flex-wrap items-center gap-y-1 gap-x-2.5 text-sm/5 text-muted-foreground tabular-nums">
                  <time>12 November 2026</time>
                  <i
                    className="w-[3px] h-[3px] opacity-60 rounded-full [background:currentcolor]"
                    aria-hidden="true"
                  />
                  <span className="inline-flex items-center gap-1.5">
                    <svg
                      className="w-4 h-4 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                    >
                      <circle cx="8" cy="8" r="5.5" />
                      <path d="M8 5v3l2 1.300" />
                    </svg>
                    7 mins
                  </span>
                </p>
              </div>
            </div>
          </article>
          <article className="bl-card flex flex-col min-w-0 overflow-hidden bg-card shadow-[inset_0_0_0_1px_var(--border)] rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]">
            <div
              className="relative flex-none h-auto overflow-hidden aspect-[16/9] rounded-none [background-color:var(--g0)] bg-[image:radial-gradient(80%_90%_at_0%_0%,var(--g1)_0%,transparent_70%),radial-gradient(80%_90%_at_100%_100%,var(--g2)_0%,transparent_70%)] [border-bottom:1px_solid_var(--border)] [background-origin:border-box]"
              aria-hidden="true"
            />
            <div className="flex flex-col flex-auto min-w-0 p-4 @min-[860px]/hero:p-5">
              <h3 className="font-heading text-pretty tracking-[-0.01em] text-[18px] leading-[1.3] font-normal text-foreground">
                <a
                  className="focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:underline hover:underline-offset-[3px]"
                  href="#"
                >
                  Typography that converts: a complete guide
                </a>
              </h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-muted-foreground text-pretty">
                Learn the fundamentals of choosing and pairing fonts that
                enhance readability.
              </p>
              <div className="grid flex-wrap items-center justify-start gap-1 mt-auto pt-4">
                <p className="flex flex-wrap items-center gap-y-1 gap-x-2.5 text-sm/5 text-muted-foreground tabular-nums">
                  <b className="font-medium text-foreground">
                    by Alex Rodriguez
                  </b>
                </p>
                <p className="flex flex-wrap items-center gap-y-1 gap-x-2.5 text-sm/5 text-muted-foreground tabular-nums">
                  <time>8 November 2026</time>
                  <i
                    className="w-[3px] h-[3px] opacity-60 rounded-full [background:currentcolor]"
                    aria-hidden="true"
                  />
                  <span className="inline-flex items-center gap-1.5">
                    <svg
                      className="w-4 h-4 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                    >
                      <circle cx="8" cy="8" r="5.5" />
                      <path d="M8 5v3l2 1.300" />
                    </svg>
                    9 mins
                  </span>
                </p>
              </div>
            </div>
          </article>
          <article className="bl-card flex flex-col min-w-0 overflow-hidden bg-card shadow-[inset_0_0_0_1px_var(--border)] rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]">
            <div
              className="relative flex-none h-auto overflow-hidden aspect-[16/9] rounded-none [background-color:var(--g0)] bg-[image:radial-gradient(90%_80%_at_50%_114%,var(--g1)_0%,transparent_70%),radial-gradient(60%_70%_at_100%_0%,var(--g2)_0%,transparent_70%)] [border-bottom:1px_solid_var(--border)] [background-origin:border-box]"
              aria-hidden="true"
            />
            <div className="flex flex-col flex-auto min-w-0 p-4 @min-[860px]/hero:p-5">
              <h3 className="font-heading text-pretty tracking-[-0.01em] text-[18px] leading-[1.3] font-normal text-foreground">
                <a
                  className="focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:underline hover:underline-offset-[3px]"
                  href="#"
                >
                  Mobile-first design principles
                </a>
              </h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-muted-foreground text-pretty">
                Essential strategies for creating responsive designs that work
                beautifully across all devices.
              </p>
              <div className="grid flex-wrap items-center justify-start gap-1 mt-auto pt-4">
                <p className="flex flex-wrap items-center gap-y-1 gap-x-2.5 text-sm/5 text-muted-foreground tabular-nums">
                  <b className="font-medium text-foreground">by Maya Patel</b>
                </p>
                <p className="flex flex-wrap items-center gap-y-1 gap-x-2.5 text-sm/5 text-muted-foreground tabular-nums">
                  <time>28 October 2026</time>
                  <i
                    className="w-[3px] h-[3px] opacity-60 rounded-full [background:currentcolor]"
                    aria-hidden="true"
                  />
                  <span className="inline-flex items-center gap-1.5">
                    <svg
                      className="w-4 h-4 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                    >
                      <circle cx="8" cy="8" r="5.5" />
                      <path d="M8 5v3l2 1.300" />
                    </svg>
                    11 mins
                  </span>
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
