"use client";

import { type CSSProperties, useEffect, useRef } from "react";

// What the section does when it is used: plain JavaScript, the same as in the HTML version.
// It is not rendered as a <script>: React would not run it in the browser. The component runs
// it once, when the section is on the page.
const script = `
(function () {
  var TK = '[data-tk-section="bento-grid-1"]',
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

export default function BentoGrid1() {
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
      data-tk-section="bento-grid-1"
    >
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="grid gap-4 justify-items-center text-center @min-[860px]/hero:gap-5">
          <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
            Introducing saaslandings
          </span>
          <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[48px] @min-[860px]/hero:leading-[1.08]">
            Design resources for SaaS success
          </h2>
          <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
            Unlock the power of stunning design for your SaaS projects and
            create a memorable user experience that drives growth and customer
            satisfaction
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-8 @min-[860px]/hero:grid-cols-12 @min-[860px]/hero:gap-4 @min-[860px]/hero:mt-12 @min-[860px]/hero:auto-rows-[minmax(var(--rh,172px),auto)]">
          <article
            className="bt col-span-2 relative flex flex-col gap-2 min-w-0 overflow-hidden bg-card shadow-[inset_0_0_0_1px_var(--border)] p-5 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:col-[var(--cs,auto)_/_span_var(--c,4)] @min-[860px]/hero:row-[var(--rs,auto)_/_span_var(--r,1)] @min-[860px]/hero:p-7 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]"
            style={{ "--c": "4", "--r": "1" } as CSSProperties}
          >
            <svg
              className="flex-none w-6 h-6 stroke-current mb-2 text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] @min-[860px]/hero:w-7 @min-[860px]/hero:h-7 @min-[860px]/hero:mb-3"
              aria-hidden="true"
              viewBox="0 0 20 20"
            >
              <path d="M4 16.500V10M10 16.500v-13M16 16.500V7" />
            </svg>
            <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              Advanced analytics
            </h3>
            <p className="text-[14px] leading-[1.55] text-muted-foreground">
              Goes beyond surface-level data, delving deep into your information
              to reveal crucial insights.
            </p>
            <span className="mt-auto" />
            <a
              className="text-secondary-foreground inline-flex items-center justify-center gap-2 mt-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] self-start py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              See detail
            </a>
          </article>
          <article
            className="bt col-span-2 relative flex flex-col gap-2 min-w-0 overflow-hidden bg-card shadow-[inset_0_0_0_1px_var(--border)] p-5 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:col-[var(--cs,auto)_/_span_var(--c,4)] @min-[860px]/hero:row-[var(--rs,auto)_/_span_var(--r,1)] @min-[860px]/hero:p-7 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]"
            style={{ "--c": "4", "--r": "1" } as CSSProperties}
          >
            <svg
              className="flex-none w-6 h-6 stroke-current mb-2 text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] @min-[860px]/hero:w-7 @min-[860px]/hero:h-7 @min-[860px]/hero:mb-3"
              aria-hidden="true"
              viewBox="0 0 20 20"
            >
              <path d="M11 2 4.500 11H9l-1 7 6.500-9H10z" />
            </svg>
            <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              Seamless integration
            </h3>
            <p className="text-[14px] leading-[1.55] text-muted-foreground">
              Say goodbye to silos and hello to smooth data flow across
              platforms.
            </p>
            <span className="mt-auto" />
            <a
              className="text-secondary-foreground inline-flex items-center justify-center gap-2 mt-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] self-start py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              See detail
            </a>
          </article>
          <article
            className="bt col-span-2 relative flex flex-col gap-2 min-w-0 overflow-hidden bg-card shadow-[inset_0_0_0_1px_var(--border)] p-5 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:col-[var(--cs,auto)_/_span_var(--c,4)] @min-[860px]/hero:row-[var(--rs,auto)_/_span_var(--r,1)] @min-[860px]/hero:p-7 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]"
            style={{ "--c": "4", "--r": "1" } as CSSProperties}
          >
            <svg
              className="flex-none w-6 h-6 stroke-current mb-2 text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] @min-[860px]/hero:w-7 @min-[860px]/hero:h-7 @min-[860px]/hero:mb-3"
              aria-hidden="true"
              viewBox="0 0 20 20"
            >
              <rect x="5.500" y="2.500" width="9" height="15" rx="2" />
              <path d="M9 15h2" />
            </svg>
            <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              Intuitive user interface
            </h3>
            <p className="text-[14px] leading-[1.55] text-muted-foreground">
              Designed with you in mind, interface offers a seamless and
              user-friendly platform.
            </p>
            <span className="mt-auto" />
            <a
              className="text-secondary-foreground inline-flex items-center justify-center gap-2 mt-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] self-start py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              See detail
            </a>
          </article>
          <article
            className="bt col-span-2 relative flex flex-col gap-2 min-w-0 overflow-hidden bg-card shadow-[inset_0_0_0_1px_var(--border)] p-5 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:col-[var(--cs,auto)_/_span_var(--c,4)] @min-[860px]/hero:row-[var(--rs,auto)_/_span_var(--r,1)] @min-[860px]/hero:p-7 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]"
            style={{ "--c": "6", "--r": "1" } as CSSProperties}
          >
            <svg
              className="flex-none w-6 h-6 stroke-current mb-2 text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] @min-[860px]/hero:w-7 @min-[860px]/hero:h-7 @min-[860px]/hero:mb-3"
              aria-hidden="true"
              viewBox="0 0 20 20"
            >
              <path d="M10 2.500v7.500h7.500A7.500 7.500 0 1 1 10 2.500z" />
              <path d="M12.500 2.900a7.500 7.500 0 0 1 4.600 4.600h-4.600z" />
            </svg>
            <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              Dynamic reporting
            </h3>
            <p className="text-[14px] leading-[1.55] text-muted-foreground">
              Watch your information come to life as our feature translates raw
              data into interactive visual narratives.
            </p>
            <span className="mt-auto" />
            <a
              className="text-secondary-foreground inline-flex items-center justify-center gap-2 mt-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] self-start py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              See detail
            </a>
          </article>
          <article
            className="bt col-span-2 relative flex flex-col gap-2 min-w-0 overflow-hidden bg-card shadow-[inset_0_0_0_1px_var(--border)] p-5 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:col-[var(--cs,auto)_/_span_var(--c,4)] @min-[860px]/hero:row-[var(--rs,auto)_/_span_var(--r,1)] @min-[860px]/hero:p-7 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]"
            style={{ "--c": "6", "--r": "1" } as CSSProperties}
          >
            <svg
              className="flex-none w-6 h-6 stroke-current mb-2 text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] @min-[860px]/hero:w-7 @min-[860px]/hero:h-7 @min-[860px]/hero:mb-3"
              aria-hidden="true"
              viewBox="0 0 20 20"
            >
              <path d="M6 15.500a3.500 3.500 0 0 1-.500-7 4.500 4.500 0 0 1 8.800-.800A3.900 3.900 0 0 1 14 15.500z" />
            </svg>
            <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              Effortless migration
            </h3>
            <p className="text-[14px] leading-[1.55] text-muted-foreground">
              Leave behind the complexities and embrace a new chapter
              hassle-free.
            </p>
            <span className="mt-auto" />
            <a
              className="text-secondary-foreground inline-flex items-center justify-center gap-2 mt-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] self-start py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              See detail
            </a>
          </article>
          <article
            className="bt col-span-2 relative flex flex-col gap-2 min-w-0 overflow-hidden bg-card shadow-[inset_0_0_0_1px_var(--border)] p-5 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:col-[var(--cs,auto)_/_span_var(--c,4)] @min-[860px]/hero:row-[var(--rs,auto)_/_span_var(--r,1)] @min-[860px]/hero:p-7 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]"
            style={
              {
                "--c": "6",
                "--r": "2",
                "--cs": "7",
                "--rs": "2",
              } as CSSProperties
            }
          >
            <svg
              className="flex-none w-6 h-6 stroke-current mb-2 text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] @min-[860px]/hero:w-7 @min-[860px]/hero:h-7 @min-[860px]/hero:mb-3"
              aria-hidden="true"
              viewBox="0 0 20 20"
            >
              <circle cx="10" cy="10" r="7.500" />
              <path d="M7 11.500a3.500 3.500 0 0 0 6 0M7.500 8h.01M12.500 8h.01" />
            </svg>
            <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              Expert consultation
            </h3>
            <p className="text-[14px] leading-[1.55] text-muted-foreground">
              Experienced advisors are here to provide you with personalized
              guidance every step of the way.
            </p>
            <span className="mt-auto" />
            <a
              className="text-secondary-foreground inline-flex items-center justify-center gap-2 mt-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] self-start py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              See detail
            </a>
          </article>
          <article
            className="bt col-span-2 relative flex flex-col gap-2 min-w-0 overflow-hidden bg-card shadow-[inset_0_0_0_1px_var(--border)] p-5 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:col-[var(--cs,auto)_/_span_var(--c,4)] @min-[860px]/hero:row-[var(--rs,auto)_/_span_var(--r,1)] @min-[860px]/hero:p-7 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]"
            style={{ "--c": "4", "--r": "1" } as CSSProperties}
          >
            <svg
              className="flex-none w-6 h-6 stroke-current mb-2 text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] @min-[860px]/hero:w-7 @min-[860px]/hero:h-7 @min-[860px]/hero:mb-3"
              aria-hidden="true"
              viewBox="0 0 20 20"
            >
              <path d="M10 16.500C4 12.500 2.500 9.500 2.500 7.200a3.700 3.700 0 0 1 7.500-1 3.700 3.700 0 0 1 7.500 1c0 2.300-1.500 5.300-7.500 9.300z" />
            </svg>
            <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              Sleek design
            </h3>
            <p className="text-[14px] leading-[1.55] text-muted-foreground">
              Navigate effortlessly through our platform’s features while
              enjoying a pleasing experience.
            </p>
            <span className="mt-auto" />
            <a
              className="text-secondary-foreground inline-flex items-center justify-center gap-2 mt-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] self-start py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              See detail
            </a>
          </article>
          <article
            className="bt col-span-2 relative flex flex-col gap-2 min-w-0 overflow-hidden bg-card shadow-[inset_0_0_0_1px_var(--border)] p-5 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:col-[var(--cs,auto)_/_span_var(--c,4)] @min-[860px]/hero:row-[var(--rs,auto)_/_span_var(--r,1)] @min-[860px]/hero:p-7 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]"
            style={{ "--c": "8", "--r": "1" } as CSSProperties}
          >
            <svg
              className="flex-none w-6 h-6 stroke-current mb-2 text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] @min-[860px]/hero:w-7 @min-[860px]/hero:h-7 @min-[860px]/hero:mb-3"
              aria-hidden="true"
              viewBox="0 0 20 20"
            >
              <path d="M5 3.500l10.500 4.800-4.400 1.700-1.800 4.500z" />
              <path d="M12.500 12.500 16 16" />
            </svg>
            <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              Real-time analytics
            </h3>
            <p className="text-[14px] leading-[1.55] text-muted-foreground">
              Witness your data evolve in real-time, allowing you to capture
              trends as they emerge.
            </p>
            <span className="mt-auto" />
            <a
              className="text-secondary-foreground inline-flex items-center justify-center gap-2 mt-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] self-start py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              See detail
            </a>
          </article>
        </div>
      </section>
    </div>
  );
}
