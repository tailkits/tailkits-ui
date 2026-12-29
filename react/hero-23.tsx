"use client";

import { useEffect, useRef } from "react";

// What the section does when it is used: plain JavaScript, the same as in the HTML version.
// It is not rendered as a <script>: React would not run it in the browser. The component runs
// it once, when the section is on the page.
const script = `
(function () {
  var TK = '[data-tk-section="hero-23"]',
    tk = document.currentScript;
  while (tk && !(tk.hasAttribute && tk.hasAttribute("data-tk-section")))
    tk = tk.previousElementSibling;
  if (tk) {
    if (!tk.getAttribute("data-tk-id"))
      tk.setAttribute("data-tk-id", Math.random().toString(36).slice(2));
    TK = '[data-tk-id="' + tk.getAttribute("data-tk-id") + '"]';
  }
  (function () {
    // The menu button opens and closes the sheet under the bar. A link in the sheet closes it, and so does Escape.
    function all(sel, root) {
      return Array.prototype.slice.call(
        (root || document).querySelectorAll(sel),
      );
    }
    all("" + TK + " [data-nav-sheet]").forEach(function (sheet) {
      var button = sheet.parentNode.querySelector("[data-nav-toggle]");
      if (!button) return;
      function set(open) {
        sheet.hidden = !open;
        button.setAttribute("aria-expanded", open ? "true" : "false");
      }
      button.addEventListener("click", function () {
        set(sheet.hidden);
      });
      sheet.addEventListener("click", function (e) {
        if (e.target.closest("a")) set(false);
      });
      sheet.parentNode.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !sheet.hidden) {
          set(false);
          button.focus();
        }
      });
    });
  })();
})();
`;

export default function Hero23() {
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
      className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--grid:#1b1a1717] dark:[--grid:#ffffff14] @min-[390px]/hero:dark:[--grid:#ffffff14] @min-[860px]/hero:dark:[--grid:#ffffff14] antialiased"
      data-tk-section="hero-23"
    >
      <div
        className="absolute -z-1 inset-0 bg-[image:linear-gradient(to_right,var(--grid)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid)_1px,transparent_1px)] [background-size:40px_40px] [background-position:right_top] [mask-image:radial-gradient(110%_60%_at_60%_100%,rgb(0,0,0)_10%,transparent_100%)] @min-[860px]/hero:[background-size:64px_64px] @min-[860px]/hero:[mask-image:radial-gradient(64%_110%_at_82%_50%,rgb(0,0,0)_10%,transparent_100%)]"
        aria-hidden="true"
      />
      <header className="relative z-2 flex items-center justify-between gap-4 py-3.5 px-5 @min-[860px]/hero:grid @min-[860px]/hero:grid-cols-[1fr_auto_1fr] @min-[860px]/hero:py-5 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))]">
        <a
          className="inline-flex items-center gap-2 text-[16px] leading-5 font-semibold tracking-[-0.01em] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
          href="#"
        >
          <svg
            className="w-5.5 h-5.5 fill-current"
            aria-hidden="true"
            viewBox="0 0 32 32"
          >
            <path d="M19.9825 0C19.6374 4.78312 17.5074 9.07169 14.2553 12.203C17.9566 9.44226 22.5475 7.808 27.52 7.808C29.0547 7.808 30.553 7.96367 32 8.26007V19.8528C30.6297 19.2479 29.1141 18.912 27.52 18.912C21.3874 18.912 16.416 23.8834 16.416 30.016C16.416 30.6932 16.4766 31.3562 16.5927 32H5.39942C5.34155 31.3464 5.312 30.6846 5.312 30.016C5.312 23.6486 7.99172 17.9071 12.2849 13.8577C9.17118 16.1306 5.33424 17.472 1.184 17.472C0.786337 17.472 0.39155 17.4597 0 17.4354V7.97434C0.387831 8.02295 0.78299 8.048 1.184 8.048C5.92134 8.048 9.84226 4.5525 10.5083 0H19.9825Z" />
          </svg>
          <span>saaslandings</span>
        </a>
        <nav
          className="hidden items-center gap-1 @min-[860px]/hero:flex"
          aria-label="Main"
        >
          <a
            className="text-tk-nav-ink text-sm/5 font-medium py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            Features
          </a>
          <a
            className="text-tk-nav-ink text-sm/5 font-medium py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            Pricing
          </a>
          <a
            className="text-tk-nav-ink text-sm/5 font-medium py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            Docs
          </a>
          <a
            className="text-tk-nav-ink text-sm/5 font-medium py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            Blog
          </a>
        </nav>
        <div className="flex items-center gap-2 @min-[860px]/hero:justify-self-end">
          <a
            className="text-sm/5 font-medium hidden py-2 px-3 rounded-(--radius) @min-[860px]/hero:block focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            Log in
          </a>
          <a
            className="text-primary-foreground hidden items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer py-2 px-3 rounded-(--radius) @min-[390px]/hero:inline-flex focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            Get started
          </a>
          <button
            className="w-9 h-9 text-foreground relative flex-none bg-none cursor-pointer leading-[normal] rounded-(--radius) @min-[860px]/hero:hidden focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] aria-[expanded=true]:bg-foreground/8 before:content-[''] before:absolute before:left-[9px] before:w-4.5 before:h-0.5 before:top-3.5 before:[background:linear-gradient(currentcolor,currentcolor)_center_top_/_100%_1.5px_no-repeat] before:[transform-origin:50%_0.75px] before:[transition:top_0.18s,transform_0.18s] aria-[expanded=true]:before:top-[17.25px] aria-[expanded=true]:before:[transform:rotate(45deg)] motion-reduce:before:transition-none after:content-[''] after:absolute after:left-[9px] after:w-4.5 after:h-0.5 after:top-[21px] after:[background:linear-gradient(currentcolor,currentcolor)_center_top_/_100%_1.5px_no-repeat] after:[transform-origin:50%_0.75px] after:[transition:top_0.18s,transform_0.18s] aria-[expanded=true]:after:top-[17.25px] aria-[expanded=true]:after:[transform:rotate(-45deg)] motion-reduce:after:transition-none"
            type="button"
            data-nav-toggle=""
            aria-expanded="false"
            aria-controls="hero-menu-23"
            aria-label="Menu"
          />
        </div>
      </header>
      <div
        className="relative z-2 grid gap-2 mx-3 mb-4 bg-card shadow-tk-float p-2 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:hidden"
        id="hero-menu-23"
        data-nav-sheet=""
        hidden
      >
        <nav aria-label="Menu">
          <ul className="grid gap-0.5 list-none">
            <li>
              <a
                className="text-tk-nav-ink block text-sm/5 font-medium py-2.5 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground hover:[background:color-mix(in_srgb,var(--foreground)_7%,transparent)]"
                href="#"
              >
                Features
              </a>
            </li>
            <li>
              <a
                className="text-tk-nav-ink block text-sm/5 font-medium py-2.5 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground hover:[background:color-mix(in_srgb,var(--foreground)_7%,transparent)]"
                href="#"
              >
                Pricing
              </a>
            </li>
            <li>
              <a
                className="text-tk-nav-ink block text-sm/5 font-medium py-2.5 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground hover:[background:color-mix(in_srgb,var(--foreground)_7%,transparent)]"
                href="#"
              >
                Docs
              </a>
            </li>
            <li>
              <a
                className="text-tk-nav-ink block text-sm/5 font-medium py-2.5 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground hover:[background:color-mix(in_srgb,var(--foreground)_7%,transparent)]"
                href="#"
              >
                Blog
              </a>
            </li>
          </ul>
        </nav>
        <div className="grid grid-flow-col auto-cols-[minmax(0px,1fr)] gap-2 pt-3 px-1 pb-1 [border-top:1px_solid_var(--border)]">
          <a
            className="text-secondary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            Log in
          </a>
          <a
            className="text-primary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            Get started
          </a>
        </div>
      </div>
      <section className="grid gap-9 pt-10 pb-14 pl-5 @min-[860px]/hero:gap-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:pb-26 @min-[860px]/hero:pl-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:grid-cols-[minmax(0px,5fr)_minmax(0px,6fr)] @min-[860px]/hero:items-center">
        <div className="grid gap-4 justify-items-start min-w-0 pr-5 @min-[860px]/hero:gap-6 @min-[860px]/hero:pr-0">
          <a
            className="text-secondary-foreground inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] py-1 px-2.5 rounded-full focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            Introducing saaslandings
            <svg
              className="w-3.5 h-3.5 opacity-60"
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
          <h1 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[48px] @min-[860px]/hero:leading-[1.08]">
            One grid for every section.
          </h1>
          <p className="max-w-[30em] text-[16px] leading-[1.55] text-muted-foreground text-pretty">
            Spacing, type and columns follow the same grid, so sections from
            different pages still look like they belong together.
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-2">
            <a
              className="text-primary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              Get started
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
            </a>
          </div>
        </div>
        <div className="overflow-hidden pb-11 -mb-11">
          <img
            className="max-w-none relative place-items-center w-[122%] aspect-[16/10] shadow-tk-ph bg-tk-ph-bg bg-none h-auto object-cover object-[left_top] rounded-tl-[calc(var(--radius)*1.2)] rounded-tr-none rounded-br-none rounded-bl-[calc(var(--radius)*1.2)] [border-top:1px_solid_var(--tk-ph-line)] [border-bottom:1px_solid_var(--tk-ph-line)] [border-left:1px_solid_var(--tk-ph-line)] @min-[860px]/hero:w-[114%] @min-[860px]/hero:rounded-tl-[calc(var(--radius)*1.6)] @min-[860px]/hero:rounded-bl-[calc(var(--radius)*1.6)]"
            src="https://tailkits.com/ui/v2/shots/23-infra.webp"
            alt="Demo screen: infrastructure monitoring, a dark product"
            width="1920"
            height="1200"
            decoding="async"
          />
        </div>
      </section>
    </div>
  );
}
