"use client";

import { type CSSProperties, useEffect, useRef } from "react";

// What the section does when it is used: plain JavaScript, the same as in the HTML version.
// It is not rendered as a <script>: React would not run it in the browser. The component runs
// it once, when the section is on the page.
const script = `
(function () {
  var TK = '[data-tk-section="integrations-1"]',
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
    all("" + TK + " [data-filter]").forEach(function (input) {
      var tk = input.closest("" + TK + ""),
        items = all("[data-filter-list] > li", tk),
        none = tk.querySelector("[data-filter-none]");
      input.addEventListener("input", function () {
        var q = input.value.trim().toLowerCase(),
          n = 0;
        items.forEach(function (li) {
          var hit = !q || li.getAttribute("data-terms").indexOf(q) !== -1;
          li.hidden = !hit;
          if (hit) n++;
        });
        none.hidden = n > 0;
      });
    });
    all("" + TK + " [data-pause]").forEach(function (b) {
      var m = b.closest(".kt").querySelector("[data-marquee]");
      b.addEventListener("click", function () {
        var paused = !m.hasAttribute("data-paused");
        m.toggleAttribute("data-paused", paused);
        b.setAttribute("aria-pressed", paused ? "true" : "false");
        b.textContent = (paused ? "Play" : "Pause") + " integrations";
      });
    });
    all("" + TK + " [data-connect]").forEach(function (b) {
      b.addEventListener("click", function () {
        var on = b.getAttribute("aria-pressed") !== "true";
        b.setAttribute("aria-pressed", on ? "true" : "false");
        b.innerHTML = on
          ? '<svg class="kt-i kt-i--s" aria-hidden="true" viewBox="0 0 20 20"><path d="M4.5 10.5 8.5 14.5 15.5 6"/></svg><span>Connected</span>'
          : "<span>Connect</span>";
      });
    });
  })();
})();
`;

export default function Integrations1() {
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
      className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g1:#95cea0] [--g2:#917cc2] [--hi:#ffffff73] dark:[--g1:#2c5e35] dark:[--g2:#3b2c5e] dark:[--hi:#ffffff14] @min-[860px]/hero:dark:[--g1:#2c5e35] @min-[860px]/hero:dark:[--g2:#3b2c5e] @min-[860px]/hero:dark:[--hi:#ffffff14] antialiased"
      data-tk-section="integrations-1"
    >
      <section className="kt relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="grid gap-4 justify-items-center text-center @min-[860px]/hero:gap-5">
          <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
            <svg
              className="kt-i w-3.5 h-3.5 opacity-70 flex-none stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
              aria-hidden="true"
              viewBox="0 0 20 20"
            >
              <path d="M8 3.500h4v2.200a1.600 1.600 0 1 0 3 0V5.500h1.500v4h-1a1.600 1.600 0 1 0 0 3h1v4h-4.300v-1a1.600 1.600 0 1 0-3 0v1H3.500v-4.300h1a1.600 1.600 0 1 0 0-3h-1V5.500H8z" />
            </svg>
            Integrations
          </span>
          <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
            Works with the tools you already use
          </h2>
          <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
            Connect Saaslandings to your stack in a few clicks. Forms, payments
            and analytics flow where your team already works.
          </p>
          <form
            className="flex w-full max-w-[440px] mt-7 @min-[860px]/hero:mt-9"
            role="search"
            action="#"
          >
            <label
              className="flex-auto min-w-0 flex items-center gap-2 bg-card shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] text-tk-faint cursor-text w-full py-2.5 px-3 rounded-(--radius) focus-within:shadow-[inset_0_0_0_1.5px_var(--foreground)]"
              htmlFor="i1-q"
            >
              <svg
                className="kt-i flex-none w-4 h-4 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                aria-hidden="true"
                viewBox="0 0 20 20"
              >
                <circle cx="9" cy="9" r="5.500" />
                <path d="M13.200 13.200 17 17" />
              </svg>
              <span className="absolute w-[1px] h-[1px] overflow-hidden whitespace-nowrap [clip-path:inset(50%)]">
                Search integrations
              </span>
              <input
                className={
                  "[outline:0px] flex-auto w-full min-w-0 bg-none text-sm/5 font-medium text-foreground not-italic focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] placeholder:text-tk-faint placeholder:opacity-100 [&::-webkit-search-cancel-button]:[appearance:none]"
                }
                id="i1-q"
                type="search"
                name="q"
                placeholder="Search 120+ integrations"
                autoComplete="off"
                data-filter=""
              />
            </label>
          </form>
        </div>
        <ul
          className="grid grid-cols-2 gap-3 mt-8 list-none @min-[860px]/hero:grid-cols-4 @min-[860px]/hero:gap-4 @min-[860px]/hero:mt-12"
          data-filter-list=""
        >
          <li data-terms="chatline messaging">
            <a
              className="flex items-center gap-3 h-full bg-card shadow-[inset_0_0_0_1px_var(--border)] p-3 rounded-[calc(var(--radius)*1.6)] @min-[860px]/hero:p-4 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:[background-color:var(--mute)]"
              href="#"
            >
              <span
                className="grid place-items-center flex-none w-10 h-10 text-foreground rounded-[calc(var(--radius)*1.2)] [background:radial-gradient(circle_at_28%_18%,var(--hi)_0%,transparent_62%),color-mix(in_srgb,var(--g1)_calc(var(--t)_*_1%),var(--g2))]"
                style={{ "--t": "0" } as CSSProperties}
              >
                <svg
                  className="kt-i flex-none w-5 h-5 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M3 4h10.500v7H8l-3 2.600V11H3z" />
                  <path d="M9.500 13.500H12l3 2.500v-2.500h2V7.500h-1.500" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-base/6 font-semibold text-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Chatline
                </span>
                <span className="block text-sm/5 text-muted-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Messaging
                </span>
              </span>
            </a>
          </li>
          <li data-terms="paybridge payments">
            <a
              className="flex items-center gap-3 h-full bg-card shadow-[inset_0_0_0_1px_var(--border)] p-3 rounded-[calc(var(--radius)*1.6)] @min-[860px]/hero:p-4 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:[background-color:var(--mute)]"
              href="#"
            >
              <span
                className="grid place-items-center flex-none w-10 h-10 text-foreground rounded-[calc(var(--radius)*1.2)] [background:radial-gradient(circle_at_28%_18%,var(--hi)_0%,transparent_62%),color-mix(in_srgb,var(--g1)_calc(var(--t)_*_1%),var(--g2))]"
                style={{ "--t": "9" } as CSSProperties}
              >
                <svg
                  className="kt-i flex-none w-5 h-5 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <rect x="2.500" y="4.500" width="15" height="11" rx="2" />
                  <path d="M2.500 8.500h15M5.500 12.500h3" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-base/6 font-semibold text-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Paybridge
                </span>
                <span className="block text-sm/5 text-muted-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Payments
                </span>
              </span>
            </a>
          </li>
          <li data-terms="metricly analytics">
            <a
              className="flex items-center gap-3 h-full bg-card shadow-[inset_0_0_0_1px_var(--border)] p-3 rounded-[calc(var(--radius)*1.6)] @min-[860px]/hero:p-4 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:[background-color:var(--mute)]"
              href="#"
            >
              <span
                className="grid place-items-center flex-none w-10 h-10 text-foreground rounded-[calc(var(--radius)*1.2)] [background:radial-gradient(circle_at_28%_18%,var(--hi)_0%,transparent_62%),color-mix(in_srgb,var(--g1)_calc(var(--t)_*_1%),var(--g2))]"
                style={{ "--t": "18" } as CSSProperties}
              >
                <svg
                  className="kt-i flex-none w-5 h-5 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M4 16.500V10M10 16.500v-13M16 16.500V7" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-base/6 font-semibold text-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Metricly
                </span>
                <span className="block text-sm/5 text-muted-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Analytics
                </span>
              </span>
            </a>
          </li>
          <li data-terms="mailroom email">
            <a
              className="flex items-center gap-3 h-full bg-card shadow-[inset_0_0_0_1px_var(--border)] p-3 rounded-[calc(var(--radius)*1.6)] @min-[860px]/hero:p-4 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:[background-color:var(--mute)]"
              href="#"
            >
              <span
                className="grid place-items-center flex-none w-10 h-10 text-foreground rounded-[calc(var(--radius)*1.2)] [background:radial-gradient(circle_at_28%_18%,var(--hi)_0%,transparent_62%),color-mix(in_srgb,var(--g1)_calc(var(--t)_*_1%),var(--g2))]"
                style={{ "--t": "27" } as CSSProperties}
              >
                <svg
                  className="kt-i flex-none w-5 h-5 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <rect x="2.500" y="4.500" width="15" height="11" rx="2" />
                  <path d="M3 5.500l7 5.500 7-5.500" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-base/6 font-semibold text-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Mailroom
                </span>
                <span className="block text-sm/5 text-muted-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Email
                </span>
              </span>
            </a>
          </li>
          <li data-terms="calendo scheduling">
            <a
              className="flex items-center gap-3 h-full bg-card shadow-[inset_0_0_0_1px_var(--border)] p-3 rounded-[calc(var(--radius)*1.6)] @min-[860px]/hero:p-4 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:[background-color:var(--mute)]"
              href="#"
            >
              <span
                className="grid place-items-center flex-none w-10 h-10 text-foreground rounded-[calc(var(--radius)*1.2)] [background:radial-gradient(circle_at_28%_18%,var(--hi)_0%,transparent_62%),color-mix(in_srgb,var(--g1)_calc(var(--t)_*_1%),var(--g2))]"
                style={{ "--t": "36" } as CSSProperties}
              >
                <svg
                  className="kt-i flex-none w-5 h-5 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <rect x="3" y="4" width="14" height="13" rx="2" />
                  <path d="M3 8h14M7 2.500v3M13 2.500v3" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-base/6 font-semibold text-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Calendo
                </span>
                <span className="block text-sm/5 text-muted-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Scheduling
                </span>
              </span>
            </a>
          </li>
          <li data-terms="storebox database">
            <a
              className="flex items-center gap-3 h-full bg-card shadow-[inset_0_0_0_1px_var(--border)] p-3 rounded-[calc(var(--radius)*1.6)] @min-[860px]/hero:p-4 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:[background-color:var(--mute)]"
              href="#"
            >
              <span
                className="grid place-items-center flex-none w-10 h-10 text-foreground rounded-[calc(var(--radius)*1.2)] [background:radial-gradient(circle_at_28%_18%,var(--hi)_0%,transparent_62%),color-mix(in_srgb,var(--g1)_calc(var(--t)_*_1%),var(--g2))]"
                style={{ "--t": "45" } as CSSProperties}
              >
                <svg
                  className="kt-i flex-none w-5 h-5 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <ellipse cx="10" cy="5" rx="6.500" ry="2.500" />
                  <path d="M3.500 5v10c0 1.400 2.900 2.500 6.500 2.500s6.500-1.100 6.500-2.500V5M3.500 10c0 1.400 2.900 2.500 6.500 2.500s6.500-1.100 6.500-2.500" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-base/6 font-semibold text-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Storebox
                </span>
                <span className="block text-sm/5 text-muted-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Database
                </span>
              </span>
            </a>
          </li>
          <li data-terms="formly forms">
            <a
              className="flex items-center gap-3 h-full bg-card shadow-[inset_0_0_0_1px_var(--border)] p-3 rounded-[calc(var(--radius)*1.6)] @min-[860px]/hero:p-4 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:[background-color:var(--mute)]"
              href="#"
            >
              <span
                className="grid place-items-center flex-none w-10 h-10 text-foreground rounded-[calc(var(--radius)*1.2)] [background:radial-gradient(circle_at_28%_18%,var(--hi)_0%,transparent_62%),color-mix(in_srgb,var(--g1)_calc(var(--t)_*_1%),var(--g2))]"
                style={{ "--t": "55" } as CSSProperties}
              >
                <svg
                  className="kt-i flex-none w-5 h-5 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M5 2.500h7l3.500 3.500v11.500H5z" />
                  <path d="M12 2.500V6h3.500M7.500 10h5M7.500 13h5" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-base/6 font-semibold text-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Formly
                </span>
                <span className="block text-sm/5 text-muted-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Forms
                </span>
              </span>
            </a>
          </li>
          <li data-terms="hookshot automation">
            <a
              className="flex items-center gap-3 h-full bg-card shadow-[inset_0_0_0_1px_var(--border)] p-3 rounded-[calc(var(--radius)*1.6)] @min-[860px]/hero:p-4 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:[background-color:var(--mute)]"
              href="#"
            >
              <span
                className="grid place-items-center flex-none w-10 h-10 text-foreground rounded-[calc(var(--radius)*1.2)] [background:radial-gradient(circle_at_28%_18%,var(--hi)_0%,transparent_62%),color-mix(in_srgb,var(--g1)_calc(var(--t)_*_1%),var(--g2))]"
                style={{ "--t": "64" } as CSSProperties}
              >
                <svg
                  className="kt-i flex-none w-5 h-5 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M11 2 4.500 11H9l-1 7 6.500-9H10z" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-base/6 font-semibold text-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Hookshot
                </span>
                <span className="block text-sm/5 text-muted-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Automation
                </span>
              </span>
            </a>
          </li>
          <li data-terms="cloudvault storage">
            <a
              className="flex items-center gap-3 h-full bg-card shadow-[inset_0_0_0_1px_var(--border)] p-3 rounded-[calc(var(--radius)*1.6)] @min-[860px]/hero:p-4 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:[background-color:var(--mute)]"
              href="#"
            >
              <span
                className="grid place-items-center flex-none w-10 h-10 text-foreground rounded-[calc(var(--radius)*1.2)] [background:radial-gradient(circle_at_28%_18%,var(--hi)_0%,transparent_62%),color-mix(in_srgb,var(--g1)_calc(var(--t)_*_1%),var(--g2))]"
                style={{ "--t": "73" } as CSSProperties}
              >
                <svg
                  className="kt-i flex-none w-5 h-5 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M6 15.500a3.500 3.500 0 0 1-.500-7 4.500 4.500 0 0 1 8.800-.800A3.900 3.900 0 0 1 14 15.500z" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-base/6 font-semibold text-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Cloudvault
                </span>
                <span className="block text-sm/5 text-muted-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Storage
                </span>
              </span>
            </a>
          </li>
          <li data-terms="ticketdesk support">
            <a
              className="flex items-center gap-3 h-full bg-card shadow-[inset_0_0_0_1px_var(--border)] p-3 rounded-[calc(var(--radius)*1.6)] @min-[860px]/hero:p-4 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:[background-color:var(--mute)]"
              href="#"
            >
              <span
                className="grid place-items-center flex-none w-10 h-10 text-foreground rounded-[calc(var(--radius)*1.2)] [background:radial-gradient(circle_at_28%_18%,var(--hi)_0%,transparent_62%),color-mix(in_srgb,var(--g1)_calc(var(--t)_*_1%),var(--g2))]"
                style={{ "--t": "82" } as CSSProperties}
              >
                <svg
                  className="kt-i flex-none w-5 h-5 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <circle cx="10" cy="10" r="7.500" />
                  <circle cx="10" cy="10" r="3" />
                  <path d="M4.700 4.700l3.200 3.200M12.100 12.100l3.200 3.200M15.300 4.700l-3.200 3.200M7.900 12.100l-3.200 3.200" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-base/6 font-semibold text-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Ticketdesk
                </span>
                <span className="block text-sm/5 text-muted-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Support
                </span>
              </span>
            </a>
          </li>
          <li data-terms="pipeflow crm">
            <a
              className="flex items-center gap-3 h-full bg-card shadow-[inset_0_0_0_1px_var(--border)] p-3 rounded-[calc(var(--radius)*1.6)] @min-[860px]/hero:p-4 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:[background-color:var(--mute)]"
              href="#"
            >
              <span
                className="grid place-items-center flex-none w-10 h-10 text-foreground rounded-[calc(var(--radius)*1.2)] [background:radial-gradient(circle_at_28%_18%,var(--hi)_0%,transparent_62%),color-mix(in_srgb,var(--g1)_calc(var(--t)_*_1%),var(--g2))]"
                style={{ "--t": "91" } as CSSProperties}
              >
                <svg
                  className="kt-i flex-none w-5 h-5 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M3 4h14l-5.500 6.500V16l-3 1.500v-7z" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-base/6 font-semibold text-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Pipeflow
                </span>
                <span className="block text-sm/5 text-muted-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  CRM
                </span>
              </span>
            </a>
          </li>
          <li data-terms="signalbox alerts">
            <a
              className="flex items-center gap-3 h-full bg-card shadow-[inset_0_0_0_1px_var(--border)] p-3 rounded-[calc(var(--radius)*1.6)] @min-[860px]/hero:p-4 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:[background-color:var(--mute)]"
              href="#"
            >
              <span
                className="grid place-items-center flex-none w-10 h-10 text-foreground rounded-[calc(var(--radius)*1.2)] [background:radial-gradient(circle_at_28%_18%,var(--hi)_0%,transparent_62%),color-mix(in_srgb,var(--g1)_calc(var(--t)_*_1%),var(--g2))]"
                style={{ "--t": "100" } as CSSProperties}
              >
                <svg
                  className="kt-i flex-none w-5 h-5 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M5 13.500V9a5 5 0 0 1 10 0v4.500l1.500 1.500h-13zM8.500 17a1.600 1.600 0 0 0 3 0" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-base/6 font-semibold text-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Signalbox
                </span>
                <span className="block text-sm/5 text-muted-foreground overflow-hidden whitespace-nowrap [text-overflow:ellipsis]">
                  Alerts
                </span>
              </span>
            </a>
          </li>
        </ul>
        <p
          className="mt-8 text-sm/5 text-muted-foreground text-center"
          role="status"
          data-filter-none=""
          hidden
        >
          No integration matches that yet.{" "}
          <a
            className="text-foreground underline underline-offset-[3px] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            Request it
          </a>
        </p>
        <div className="flex justify-center mt-8 @min-[860px]/hero:mt-10">
          <a
            className="text-secondary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            Browse all integrations
            <svg
              className="w-4 h-4 flex-none"
              aria-hidden="true"
              viewBox="0 0 16 16"
            >
              <path
                d="M3 8h10M9 4l4 4-4 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}
