"use client";

import { useEffect, useRef } from "react";

// What the section does when it is used: plain JavaScript, the same as in the HTML version.
// It is not rendered as a <script>: React would not run it in the browser. The component runs
// it once, when the section is on the page.
const script = `
(function () {
  var TK = '[data-tk-section="logo-cloud-1"]',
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
    all("" + TK + " [data-pause]").forEach(function (b) {
      b.addEventListener("click", function () {
        var m = b.closest(".lg").querySelector("[data-marquee]"),
          paused = !m.hasAttribute("data-paused");
        m.toggleAttribute("data-paused", paused);
        b.setAttribute("aria-pressed", paused ? "true" : "false");
        b.textContent = (paused ? "Play" : "Pause") + " logos";
      });
    });
    all("" + TK + " [data-pager]").forEach(function (root) {
      var pages = all("[data-page]", root),
        dots = all("[data-go]", root),
        at = 0;
      function show(i) {
        at = (i + pages.length) % pages.length;
        pages.forEach(function (p, k) {
          p.hidden = k !== at;
        });
        dots.forEach(function (d, k) {
          d.setAttribute("aria-pressed", k === at ? "true" : "false");
        });
      }
      dots.forEach(function (d) {
        d.addEventListener("click", function () {
          show(Number(d.getAttribute("data-go")));
        });
      });
      all("[data-step]", root).forEach(function (b) {
        b.addEventListener("click", function () {
          show(at + Number(b.getAttribute("data-step")));
        });
      });
    });
    all("" + TK + " [data-quotes]").forEach(function (root) {
      var tabs = all("[data-q]", root),
        quotes = all("[data-quote]", root);
      tabs.forEach(function (b) {
        b.addEventListener("click", function () {
          var v = b.getAttribute("data-q");
          tabs.forEach(function (o) {
            o.setAttribute("aria-pressed", o === b ? "true" : "false");
          });
          quotes.forEach(function (q) {
            q.hidden = q.getAttribute("data-quote") !== v;
          });
        });
      });
    });
  })();
})();
`;

export default function LogoCloud1() {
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
    <>
      <div
        ref={section}
        className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--logo:color-mix(in_srgb,var(--foreground)_82%,transparent)] antialiased"
        data-tk-section="logo-cloud-1"
      >
        <section className="lg relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
          <div className="grid gap-4 justify-items-center text-center @min-[860px]/hero:gap-5">
            <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
              Introducing saaslandings
            </span>
            <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
              We build strong connections with an impressive network
            </h2>
            <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
              Witness the diverse range of trusted brands that have chosen us
              for their needs, forming a tapestry of success.
            </p>
          </div>
          <div className="w-[min(640px,100%)] h-[1px] mt-6 mx-auto bg-border @min-[860px]/hero:mt-10" />
          <div className="mt-8 @min-[860px]/hero:mt-12">
            <div
              className="group overflow-hidden [mask-image:linear-gradient(90deg,transparent,rgb(0,0,0)_12%,rgb(0,0,0)_88%,transparent)]"
              data-marquee=""
            >
              <div className="flex w-[max-content] animate-[40s_linear_infinite_lg-slide] group-data-[paused]:[animation-play-state:paused] motion-reduce:animate-none">
                <div className="flex items-center gap-12 pr-12 @min-[860px]/hero:gap-18 @min-[860px]/hero:pr-18">
                  <span
                    className="inline-flex items-center gap-2 flex-none h-8 whitespace-nowrap not-italic font-semibold text-[18px] leading-none font-sans tracking-[-0.02em] [color:var(--logo)] @min-[860px]/hero:gap-2.5 @min-[860px]/hero:h-10 @min-[860px]/hero:text-[22px]"
                    role="img"
                    aria-label="Marlo, a sample logo"
                  >
                    <svg
                      className="flex-none w-5.5 h-5.5 fill-current @min-[860px]/hero:w-[27px] @min-[860px]/hero:h-[27px]"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 6a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"
                      />
                    </svg>
                    <span aria-hidden="true">Marlo</span>
                  </span>
                  <span
                    className="inline-flex items-center gap-2 flex-none h-8 whitespace-nowrap not-italic font-bold text-[18px] leading-none tracking-[-0.03em] [color:var(--logo)] [font-family:'Plus_Jakarta_Sans',var(--tk-font-sans)] @min-[860px]/hero:gap-2.5 @min-[860px]/hero:h-10 @min-[860px]/hero:text-[22px]"
                    role="img"
                    aria-label="Wavecast, a sample logo"
                  >
                    <svg
                      className="flex-none w-5.5 h-5.5 fill-current @min-[860px]/hero:w-[27px] @min-[860px]/hero:h-[27px]"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                    >
                      <path d="M2 14c3-8 6-8 8-2s5 6 8-2l4 1c-4 12-10 11-13 3-1-3-2-3-3 1z" />
                    </svg>
                    <span aria-hidden="true">Wavecast</span>
                  </span>
                  <span
                    className="inline-flex items-center gap-2 flex-none h-8 whitespace-nowrap not-italic font-semibold text-[18px] leading-none font-sans tracking-[-0.02em] [color:var(--logo)] @min-[860px]/hero:gap-2.5 @min-[860px]/hero:h-10 @min-[860px]/hero:text-[22px]"
                    role="img"
                    aria-label="Rosterly, a sample logo"
                  >
                    <svg
                      className="flex-none w-5.5 h-5.5 fill-current @min-[860px]/hero:w-[27px] @min-[860px]/hero:h-[27px]"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                    >
                      <rect x="3" y="3" width="8" height="8" rx="2" />
                      <rect x="13" y="3" width="8" height="8" rx="4" />
                      <rect x="3" y="13" width="8" height="8" rx="4" />
                      <rect x="13" y="13" width="8" height="8" rx="2" />
                    </svg>
                    <span aria-hidden="true">Rosterly</span>
                  </span>
                  <span
                    className="inline-flex items-center gap-2 flex-none h-8 whitespace-nowrap italic font-normal text-[23px] leading-none font-heading tracking-[-0.01em] [color:var(--logo)] @min-[860px]/hero:gap-2.5 @min-[860px]/hero:h-10 @min-[860px]/hero:text-[28px]"
                    role="img"
                    aria-label="Thistle, a sample logo"
                  >
                    <svg
                      className="flex-none w-5.5 h-5.5 fill-current @min-[860px]/hero:w-[27px] @min-[860px]/hero:h-[27px]"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 1.500 14.500 9.500 22.500 12 14.500 14.500 12 22.500 9.500 14.500 1.500 12 9.500 9.500z" />
                    </svg>
                    <span aria-hidden="true">Thistle</span>
                  </span>
                  <span
                    className="inline-flex items-center gap-2 flex-none h-8 whitespace-nowrap not-italic font-semibold text-[14px] leading-none font-sans tracking-[0.14em] uppercase [color:var(--logo)] @min-[860px]/hero:gap-2.5 @min-[860px]/hero:h-10 @min-[860px]/hero:text-[17px]"
                    role="img"
                    aria-label="Sendwell, a sample logo"
                  >
                    <svg
                      className="flex-none w-5.5 h-5.5 fill-current @min-[860px]/hero:w-[27px] @min-[860px]/hero:h-[27px]"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                    >
                      <path d="M2.500 11.500 21.500 3 15 21l-3.500-7z" />
                    </svg>
                    <span aria-hidden="true">Sendwell</span>
                  </span>
                  <span
                    className="inline-flex items-center gap-2 flex-none h-8 whitespace-nowrap not-italic font-bold text-[18px] leading-none tracking-[-0.03em] [color:var(--logo)] [font-family:'Plus_Jakarta_Sans',var(--tk-font-sans)] @min-[860px]/hero:gap-2.5 @min-[860px]/hero:h-10 @min-[860px]/hero:text-[22px]"
                    role="img"
                    aria-label="Cohortly, a sample logo"
                  >
                    <svg
                      className="flex-none w-5.5 h-5.5 fill-current @min-[860px]/hero:w-[27px] @min-[860px]/hero:h-[27px]"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                    >
                      <rect x="3" y="12" width="4.500" height="9" rx="1" />
                      <rect x="9.750" y="7" width="4.500" height="14" rx="1" />
                      <rect x="16.500" y="3" width="4.500" height="18" rx="1" />
                    </svg>
                    <span aria-hidden="true">Cohortly</span>
                  </span>
                </div>
                <div
                  className="flex items-center gap-12 pr-12 @min-[860px]/hero:gap-18 @min-[860px]/hero:pr-18"
                  aria-hidden="true"
                >
                  <span
                    className="inline-flex items-center gap-2 flex-none h-8 whitespace-nowrap not-italic font-semibold text-[18px] leading-none font-sans tracking-[-0.02em] [color:var(--logo)] @min-[860px]/hero:gap-2.5 @min-[860px]/hero:h-10 @min-[860px]/hero:text-[22px]"
                    role="img"
                    aria-label="Marlo, a sample logo"
                  >
                    <svg
                      className="flex-none w-5.5 h-5.5 fill-current @min-[860px]/hero:w-[27px] @min-[860px]/hero:h-[27px]"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 6a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"
                      />
                    </svg>
                    <span aria-hidden="true">Marlo</span>
                  </span>
                  <span
                    className="inline-flex items-center gap-2 flex-none h-8 whitespace-nowrap not-italic font-bold text-[18px] leading-none tracking-[-0.03em] [color:var(--logo)] [font-family:'Plus_Jakarta_Sans',var(--tk-font-sans)] @min-[860px]/hero:gap-2.5 @min-[860px]/hero:h-10 @min-[860px]/hero:text-[22px]"
                    role="img"
                    aria-label="Wavecast, a sample logo"
                  >
                    <svg
                      className="flex-none w-5.5 h-5.5 fill-current @min-[860px]/hero:w-[27px] @min-[860px]/hero:h-[27px]"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                    >
                      <path d="M2 14c3-8 6-8 8-2s5 6 8-2l4 1c-4 12-10 11-13 3-1-3-2-3-3 1z" />
                    </svg>
                    <span aria-hidden="true">Wavecast</span>
                  </span>
                  <span
                    className="inline-flex items-center gap-2 flex-none h-8 whitespace-nowrap not-italic font-semibold text-[18px] leading-none font-sans tracking-[-0.02em] [color:var(--logo)] @min-[860px]/hero:gap-2.5 @min-[860px]/hero:h-10 @min-[860px]/hero:text-[22px]"
                    role="img"
                    aria-label="Rosterly, a sample logo"
                  >
                    <svg
                      className="flex-none w-5.5 h-5.5 fill-current @min-[860px]/hero:w-[27px] @min-[860px]/hero:h-[27px]"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                    >
                      <rect x="3" y="3" width="8" height="8" rx="2" />
                      <rect x="13" y="3" width="8" height="8" rx="4" />
                      <rect x="3" y="13" width="8" height="8" rx="4" />
                      <rect x="13" y="13" width="8" height="8" rx="2" />
                    </svg>
                    <span aria-hidden="true">Rosterly</span>
                  </span>
                  <span
                    className="inline-flex items-center gap-2 flex-none h-8 whitespace-nowrap italic font-normal text-[23px] leading-none font-heading tracking-[-0.01em] [color:var(--logo)] @min-[860px]/hero:gap-2.5 @min-[860px]/hero:h-10 @min-[860px]/hero:text-[28px]"
                    role="img"
                    aria-label="Thistle, a sample logo"
                  >
                    <svg
                      className="flex-none w-5.5 h-5.5 fill-current @min-[860px]/hero:w-[27px] @min-[860px]/hero:h-[27px]"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 1.500 14.500 9.500 22.500 12 14.500 14.500 12 22.500 9.500 14.500 1.500 12 9.500 9.500z" />
                    </svg>
                    <span aria-hidden="true">Thistle</span>
                  </span>
                  <span
                    className="inline-flex items-center gap-2 flex-none h-8 whitespace-nowrap not-italic font-semibold text-[14px] leading-none font-sans tracking-[0.14em] uppercase [color:var(--logo)] @min-[860px]/hero:gap-2.5 @min-[860px]/hero:h-10 @min-[860px]/hero:text-[17px]"
                    role="img"
                    aria-label="Sendwell, a sample logo"
                  >
                    <svg
                      className="flex-none w-5.5 h-5.5 fill-current @min-[860px]/hero:w-[27px] @min-[860px]/hero:h-[27px]"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                    >
                      <path d="M2.500 11.500 21.500 3 15 21l-3.500-7z" />
                    </svg>
                    <span aria-hidden="true">Sendwell</span>
                  </span>
                  <span
                    className="inline-flex items-center gap-2 flex-none h-8 whitespace-nowrap not-italic font-bold text-[18px] leading-none tracking-[-0.03em] [color:var(--logo)] [font-family:'Plus_Jakarta_Sans',var(--tk-font-sans)] @min-[860px]/hero:gap-2.5 @min-[860px]/hero:h-10 @min-[860px]/hero:text-[22px]"
                    role="img"
                    aria-label="Cohortly, a sample logo"
                  >
                    <svg
                      className="flex-none w-5.5 h-5.5 fill-current @min-[860px]/hero:w-[27px] @min-[860px]/hero:h-[27px]"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                    >
                      <rect x="3" y="12" width="4.500" height="9" rx="1" />
                      <rect x="9.750" y="7" width="4.500" height="14" rx="1" />
                      <rect x="16.500" y="3" width="4.500" height="18" rx="1" />
                    </svg>
                    <span aria-hidden="true">Cohortly</span>
                  </span>
                </div>
              </div>
            </div>
            <div className="flex justify-center mt-6">
              <button
                className="bg-none shadow-[inset_0_0_0_1px_var(--border)] not-italic font-medium text-sm/5 font-sans text-muted-foreground cursor-pointer py-1 px-2.5 rounded-full focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                type="button"
                data-pause=""
                aria-pressed="false"
              >
                {" "}
                Pause logos{" "}
              </button>
            </div>
          </div>
        </section>
      </div>
      <style
        dangerouslySetInnerHTML={{
          __html:
            "\n  @keyframes lg-slide {\n    100% {\n      transform: translateX(-50%);\n    }\n  }\n",
        }}
      />
    </>
  );
}
