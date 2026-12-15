"use client";

import { useEffect, useRef } from "react";

// What the section does when it is used: plain JavaScript, the same as in the HTML version.
// It is not rendered as a <script>: React would not run it in the browser. The component runs
// it once, when the section is on the page.
const script = `
(function () {
  var TK = '[data-tk-section="blog-6"]',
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

export default function Blog6() {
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
      className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g0:#ecebee] [--g1:#b8a0c8] [--g2:#a0c8b0] dark:[--g0:#1e1c22] dark:[--g1:#4a3060] dark:[--g2:#1e4c30] @min-[860px]/hero:dark:[--g0:#1e1c22] @min-[860px]/hero:dark:[--g1:#4a3060] @min-[860px]/hero:dark:[--g2:#1e4c30] antialiased"
      data-tk-section="blog-6"
    >
      <section className="bl relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="grid gap-4 justify-items-center text-center @min-[860px]/hero:gap-5">
          <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
            Introducing saaslandings
          </span>
          <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
            Exploring trends, innovations and stories in the dynamic world of
            SaaS
          </h2>
          <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
            Discover the latest innovations, cutting-edge technologies, and
            forward-thinking ideas shaping the SaaS landscape.
          </p>
          <div
            className="bl-tabs flex flex-wrap justify-center gap-2 mt-1"
            role="group"
            aria-label="Category"
          >
            <button
              className="bg-card shadow-[inset_0_0_0_1px_var(--border)] not-italic font-medium text-sm/5 font-sans text-muted-foreground whitespace-nowrap cursor-pointer py-1 px-2.5 rounded-full focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] aria-[pressed=true]:bg-primary aria-[pressed=true]:shadow-none aria-[pressed=true]:text-primary-foreground"
              type="button"
              data-tab=""
              aria-pressed="true"
            >
              {" "}
              Show all
            </button>
            <button
              className="bg-card shadow-[inset_0_0_0_1px_var(--border)] not-italic font-medium text-sm/5 font-sans text-muted-foreground whitespace-nowrap cursor-pointer py-1 px-2.5 rounded-full focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] aria-[pressed=true]:bg-primary aria-[pressed=true]:shadow-none aria-[pressed=true]:text-primary-foreground"
              type="button"
              data-tab=""
              aria-pressed="false"
            >
              {" "}
              {"Tips & Tricks"}
            </button>
            <button
              className="bg-card shadow-[inset_0_0_0_1px_var(--border)] not-italic font-medium text-sm/5 font-sans text-muted-foreground whitespace-nowrap cursor-pointer py-1 px-2.5 rounded-full focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] aria-[pressed=true]:bg-primary aria-[pressed=true]:shadow-none aria-[pressed=true]:text-primary-foreground"
              type="button"
              data-tab=""
              aria-pressed="false"
            >
              {" "}
              Trends
            </button>
            <button
              className="bg-card shadow-[inset_0_0_0_1px_var(--border)] not-italic font-medium text-sm/5 font-sans text-muted-foreground whitespace-nowrap cursor-pointer py-1 px-2.5 rounded-full focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] aria-[pressed=true]:bg-primary aria-[pressed=true]:shadow-none aria-[pressed=true]:text-primary-foreground"
              type="button"
              data-tab=""
              aria-pressed="false"
            >
              {" "}
              Insights
            </button>
            <button
              className="bg-card shadow-[inset_0_0_0_1px_var(--border)] not-italic font-medium text-sm/5 font-sans text-muted-foreground whitespace-nowrap cursor-pointer py-1 px-2.5 rounded-full focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] aria-[pressed=true]:bg-primary aria-[pressed=true]:shadow-none aria-[pressed=true]:text-primary-foreground"
              type="button"
              data-tab=""
              aria-pressed="false"
            >
              {" "}
              Marketing{" "}
            </button>
          </div>
        </div>
        <div className="grid gap-4 mt-8 @min-[860px]/hero:gap-y-8 @min-[860px]/hero:gap-x-6 @min-[860px]/hero:mt-12 @min-[860px]/hero:grid-cols-2">
          <article className="bl-card flex flex-col min-w-0 gap-4 @min-[860px]/hero:flex-row @min-[860px]/hero:gap-6 @min-[860px]/hero:items-stretch">
            <div
              className="relative flex-none h-40 overflow-hidden rounded-[calc(var(--radius)*1.6)] [background-color:var(--g0)] bg-[image:radial-gradient(90%_80%_at_50%_-10%,var(--g2)_0%,transparent_70%),radial-gradient(70%_80%_at_0%_110%,var(--g1)_0%,transparent_70%)] @min-[860px]/hero:h-auto @min-[860px]/hero:w-52 @min-[860px]/hero:min-h-[192px]"
              aria-hidden="true"
            />
            <div className="flex flex-col items-start gap-3 min-w-0 @min-[860px]/hero:justify-center">
              <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
                Tips
              </span>
              <div>
                <h3 className="font-heading text-pretty tracking-[-0.01em] text-[18px] leading-[1.3] font-normal text-foreground">
                  <a
                    className="focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:underline hover:underline-offset-[3px]"
                    href="#"
                  >
                    Mastering SaaS landing pages: 10 essential tips for
                    conversions
                  </a>
                </h3>
              </div>
              <p className="text-[14px] leading-[1.55] text-muted-foreground text-pretty">
                Optimize your landing pages to drive conversions and maximize
                user engagement.
              </p>
              <p className="flex flex-wrap items-center gap-y-1 gap-x-2.5 text-sm/5 text-muted-foreground tabular-nums">
                <b className="font-medium text-foreground">Sarah Thompson</b>
                <i
                  className="w-[3px] h-[3px] opacity-60 rounded-full [background:currentcolor]"
                  aria-hidden="true"
                />
                <time>16 November 2026</time>
              </p>
            </div>
          </article>
          <article className="bl-card flex flex-col min-w-0 gap-4 @min-[860px]/hero:flex-row @min-[860px]/hero:gap-6 @min-[860px]/hero:items-stretch">
            <div
              className="relative flex-none h-40 overflow-hidden rounded-[calc(var(--radius)*1.6)] [background-color:var(--g0)] bg-[image:radial-gradient(70%_110%_at_104%_50%,var(--g1)_0%,transparent_70%),radial-gradient(70%_80%_at_0%_100%,var(--g2)_0%,transparent_70%)] @min-[860px]/hero:h-auto @min-[860px]/hero:w-52 @min-[860px]/hero:min-h-[192px]"
              aria-hidden="true"
            />
            <div className="flex flex-col items-start gap-3 min-w-0 @min-[860px]/hero:justify-center">
              <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
                Trends
              </span>
              <div>
                <h3 className="font-heading text-pretty tracking-[-0.01em] text-[18px] leading-[1.3] font-normal text-foreground">
                  <a
                    className="focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:underline hover:underline-offset-[3px]"
                    href="#"
                  >
                    Designing SaaS landing pages that wow: best practices and
                    creative strategies
                  </a>
                </h3>
              </div>
              <p className="text-[14px] leading-[1.55] text-muted-foreground text-pretty">
                Create visually stunning and highly effective landing pages for
                your SaaS business.
              </p>
              <p className="flex flex-wrap items-center gap-y-1 gap-x-2.5 text-sm/5 text-muted-foreground tabular-nums">
                <b className="font-medium text-foreground">David Wilson</b>
                <i
                  className="w-[3px] h-[3px] opacity-60 rounded-full [background:currentcolor]"
                  aria-hidden="true"
                />
                <time>9 November 2026</time>
              </p>
            </div>
          </article>
          <article className="bl-card flex flex-col min-w-0 gap-4 @min-[860px]/hero:flex-row @min-[860px]/hero:gap-6 @min-[860px]/hero:items-stretch">
            <div
              className="relative flex-none h-40 overflow-hidden rounded-[calc(var(--radius)*1.6)] [background-color:var(--g0)] bg-[image:radial-gradient(90%_80%_at_50%_114%,var(--g1)_0%,transparent_70%),radial-gradient(60%_70%_at_100%_0%,var(--g2)_0%,transparent_70%)] @min-[860px]/hero:h-auto @min-[860px]/hero:w-52 @min-[860px]/hero:min-h-[192px]"
              aria-hidden="true"
            />
            <div className="flex flex-col items-start gap-3 min-w-0 @min-[860px]/hero:justify-center">
              <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
                Marketing
              </span>
              <div>
                <h3 className="font-heading text-pretty tracking-[-0.01em] text-[18px] leading-[1.3] font-normal text-foreground">
                  <a
                    className="focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:underline hover:underline-offset-[3px]"
                    href="#"
                  >
                    Cracking the code: writing compelling SaaS landing page copy
                    that converts
                  </a>
                </h3>
              </div>
              <p className="text-[14px] leading-[1.55] text-muted-foreground text-pretty">
                Craft persuasive and conversion-focused copywriting for your
                SaaS landing pages.
              </p>
              <p className="flex flex-wrap items-center gap-y-1 gap-x-2.5 text-sm/5 text-muted-foreground tabular-nums">
                <b className="font-medium text-foreground">Emily Roberts</b>
                <i
                  className="w-[3px] h-[3px] opacity-60 rounded-full [background:currentcolor]"
                  aria-hidden="true"
                />
                <time>2 November 2026</time>
              </p>
            </div>
          </article>
          <article className="bl-card flex flex-col min-w-0 gap-4 @min-[860px]/hero:flex-row @min-[860px]/hero:gap-6 @min-[860px]/hero:items-stretch">
            <div
              className="relative flex-none h-40 overflow-hidden rounded-[calc(var(--radius)*1.6)] [background-color:var(--g0)] bg-[image:radial-gradient(70%_110%_at_-4%_50%,var(--g2)_0%,transparent_70%),radial-gradient(70%_80%_at_100%_0%,var(--g1)_0%,transparent_70%)] @min-[860px]/hero:h-auto @min-[860px]/hero:w-52 @min-[860px]/hero:min-h-[192px]"
              aria-hidden="true"
            />
            <div className="flex flex-col items-start gap-3 min-w-0 @min-[860px]/hero:justify-center">
              <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
                Insights
              </span>
              <div>
                <h3 className="font-heading text-pretty tracking-[-0.01em] text-[18px] leading-[1.3] font-normal text-foreground">
                  <a
                    className="focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:underline hover:underline-offset-[3px]"
                    href="#"
                  >
                    User experience matters: enhancing SaaS landing pages for
                    seamless interactions
                  </a>
                </h3>
              </div>
              <p className="text-[14px] leading-[1.55] text-muted-foreground text-pretty">
                Improve user experience and boost conversions with optimized
                SaaS landing page design.
              </p>
              <p className="flex flex-wrap items-center gap-y-1 gap-x-2.5 text-sm/5 text-muted-foreground tabular-nums">
                <b className="font-medium text-foreground">Michael Anderson</b>
                <i
                  className="w-[3px] h-[3px] opacity-60 rounded-full [background:currentcolor]"
                  aria-hidden="true"
                />
                <time>26 October 2026</time>
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
