"use client";

import { useEffect, useRef } from "react";

// What the section does when it is used: plain JavaScript, the same as in the HTML version.
// It is not rendered as a <script>: React would not run it in the browser. The component runs
// it once, when the section is on the page.
const script = `
(function () {
  var TK = '[data-tk-section="team-3"]',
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
    all("" + TK + " [data-pager]").forEach(function (root) {
      var pages = all("[data-page]", root),
        at = 0;
      all("[data-step]", root).forEach(function (b) {
        b.addEventListener("click", function () {
          at = (at + 1) % pages.length;
          pages.forEach(function (p, k) {
            p.hidden = k !== at;
          });
        });
      });
    });
  })();
})();
`;

export default function Team3() {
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
      className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g1:#dfb7bc] [--g2:#87b4c9] dark:[--g1:#5f2a31] dark:[--g2:#2b4e5f] @min-[860px]/hero:dark:[--g1:#5f2a31] @min-[860px]/hero:dark:[--g2:#2b4e5f] antialiased"
      data-tk-section="team-3"
    >
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div
          className="absolute -z-1 inset-0 [background:radial-gradient(110%_24%_at_100%_0%,var(--g2)_0%,transparent_72%),radial-gradient(90%_20%_at_0%_4%,var(--g1)_0%,transparent_72%)] @min-[860px]/hero:[background:radial-gradient(46%_56%_at_100%_-8%,var(--g2)_0%,transparent_70%),radial-gradient(40%_50%_at_40%_-14%,var(--g1)_0%,transparent_72%)]"
          aria-hidden="true"
        />
        <div className="grid gap-4 justify-items-start @min-[860px]/hero:gap-5">
          <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
            Amazing team
          </span>
          <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto]">
            Meet our exceptional team
          </h2>
          <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
            The dedicated individuals behind our success, working
            collaboratively to deliver outstanding results.
          </p>
        </div>
        <div className="h-[1px] mt-6 bg-border @min-[860px]/hero:mt-8" />
        <div className="mt-7 relative @min-[860px]/hero:mt-10" data-pager="">
          <div
            className="grid gap-y-6 gap-x-3 @min-[860px]/hero:gap-y-12 @min-[860px]/hero:gap-x-6 @min-[860px]/hero:grid-cols-3"
            data-page=""
          >
            <article className="flex flex-col min-w-0">
              <div className="relative grid place-items-center flex-none h-40 overflow-hidden rounded-[calc(var(--radius)*1.6)] [background-color:var(--mute)] bg-[image:radial-gradient(80%_90%_at_0%_0%,var(--g1)_0%,transparent_70%),radial-gradient(80%_90%_at_100%_100%,var(--g2)_0%,transparent_70%)] @min-[860px]/hero:h-64 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]">
                <img
                  className="max-w-none absolute left-[50%] bottom-0 w-auto h-full [transform:translateX(-50%)]"
                  src="https://tailkits.com/ui/v2/shots/team-john-anderson.webp"
                  alt="Portrait of John Anderson"
                  width="800"
                  height="800"
                  decoding="async"
                />
              </div>
              <div className="pt-3 px-1 @min-[860px]/hero:pt-4">
                <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
                  John Anderson
                </h3>
                <p className="mt-0.5 text-sm/5 text-muted-foreground">
                  Chief Executive Officer
                </p>
              </div>
            </article>
            <article className="flex flex-col min-w-0">
              <div className="relative grid place-items-center flex-none h-40 overflow-hidden rounded-[calc(var(--radius)*1.6)] [background-color:var(--mute)] bg-[image:radial-gradient(80%_90%_at_100%_0%,var(--g1)_0%,transparent_70%),radial-gradient(80%_90%_at_0%_100%,var(--g2)_0%,transparent_70%)] @min-[860px]/hero:h-64 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]">
                <img
                  className="max-w-none absolute left-[50%] bottom-0 w-auto h-full [transform:translateX(-50%)]"
                  src="https://tailkits.com/ui/v2/shots/team-emily-thompson.webp"
                  alt="Portrait of Emily Thompson"
                  width="800"
                  height="800"
                  decoding="async"
                />
              </div>
              <div className="pt-3 px-1 @min-[860px]/hero:pt-4">
                <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
                  Emily Thompson
                </h3>
                <p className="mt-0.5 text-sm/5 text-muted-foreground">
                  Chief Technology Officer
                </p>
              </div>
            </article>
            <article className="flex flex-col min-w-0">
              <div className="relative grid place-items-center flex-none h-40 overflow-hidden rounded-[calc(var(--radius)*1.6)] [background-color:var(--mute)] bg-[image:radial-gradient(70%_110%_at_104%_50%,var(--g1)_0%,transparent_70%),radial-gradient(70%_80%_at_0%_100%,var(--g2)_0%,transparent_70%)] @min-[860px]/hero:h-64 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]">
                <img
                  className="max-w-none absolute left-[50%] bottom-0 w-auto h-full [transform:translateX(-50%)]"
                  src="https://tailkits.com/ui/v2/shots/team-sarah-roberts.webp"
                  alt="Portrait of Sarah Roberts"
                  width="800"
                  height="800"
                  decoding="async"
                />
              </div>
              <div className="pt-3 px-1 @min-[860px]/hero:pt-4">
                <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
                  Sarah Roberts
                </h3>
                <p className="mt-0.5 text-sm/5 text-muted-foreground">
                  Chief Marketing Officer
                </p>
              </div>
            </article>
          </div>
          <div
            className="grid gap-y-6 gap-x-3 @min-[860px]/hero:gap-y-12 @min-[860px]/hero:gap-x-6 @min-[860px]/hero:grid-cols-3"
            data-page=""
            hidden
          >
            <article className="flex flex-col min-w-0">
              <div className="relative grid place-items-center flex-none h-40 overflow-hidden rounded-[calc(var(--radius)*1.6)] [background-color:var(--mute)] bg-[image:radial-gradient(90%_80%_at_50%_-10%,var(--g2)_0%,transparent_70%),radial-gradient(70%_80%_at_0%_110%,var(--g1)_0%,transparent_70%)] @min-[860px]/hero:h-64 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]">
                <img
                  className="max-w-none absolute left-[50%] bottom-0 w-auto h-full [transform:translateX(-50%)]"
                  src="https://tailkits.com/ui/v2/shots/team-david-miller.webp"
                  alt="Portrait of David Miller"
                  width="800"
                  height="800"
                  decoding="async"
                />
              </div>
              <div className="pt-3 px-1 @min-[860px]/hero:pt-4">
                <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
                  David Miller
                </h3>
                <p className="mt-0.5 text-sm/5 text-muted-foreground">
                  Senior Software Engineer
                </p>
              </div>
            </article>
            <article className="flex flex-col min-w-0">
              <div className="relative grid place-items-center flex-none h-40 overflow-hidden rounded-[calc(var(--radius)*1.6)] [background-color:var(--mute)] bg-[image:radial-gradient(70%_110%_at_-4%_50%,var(--g2)_0%,transparent_70%),radial-gradient(70%_80%_at_100%_0%,var(--g1)_0%,transparent_70%)] @min-[860px]/hero:h-64 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]">
                <img
                  className="max-w-none absolute left-[50%] bottom-0 w-auto h-full [transform:translateX(-50%)]"
                  src="https://tailkits.com/ui/v2/shots/team-jessica-turner.webp"
                  alt="Portrait of Jessica Turner"
                  width="800"
                  height="800"
                  decoding="async"
                />
              </div>
              <div className="pt-3 px-1 @min-[860px]/hero:pt-4">
                <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
                  Jessica Turner
                </h3>
                <p className="mt-0.5 text-sm/5 text-muted-foreground">
                  Product Designer
                </p>
              </div>
            </article>
            <article className="flex flex-col min-w-0">
              <div className="relative grid place-items-center flex-none h-40 overflow-hidden rounded-[calc(var(--radius)*1.6)] [background-color:var(--mute)] bg-[image:radial-gradient(90%_80%_at_50%_114%,var(--g1)_0%,transparent_70%),radial-gradient(60%_70%_at_100%_0%,var(--g2)_0%,transparent_70%)] @min-[860px]/hero:h-64 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]">
                <img
                  className="max-w-none absolute left-[50%] bottom-0 w-auto h-full [transform:translateX(-50%)]"
                  src="https://tailkits.com/ui/v2/shots/team-michael-harris.webp"
                  alt="Portrait of Michael Harris"
                  width="800"
                  height="800"
                  decoding="async"
                />
              </div>
              <div className="pt-3 px-1 @min-[860px]/hero:pt-4">
                <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
                  Michael Harris
                </h3>
                <p className="mt-0.5 text-sm/5 text-muted-foreground">
                  Product Manager
                </p>
              </div>
            </article>
          </div>
          <button
            className="absolute -right-2 top-15 z-2 grid place-items-center w-10 h-10 bg-primary text-primary-foreground cursor-pointer shadow-[0_0_0_4px_var(--background)] leading-[normal] rounded-(--radius) @min-[860px]/hero:-right-5 @min-[860px]/hero:top-27 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            type="button"
            data-step="1"
            aria-label="Show the next three people"
          >
            <svg className="w-4 h-4" aria-hidden="true" viewBox="0 0 16 16">
              <path
                d="M3 8h10M9 4l4 4-4 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </section>
    </div>
  );
}
