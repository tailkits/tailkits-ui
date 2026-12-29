"use client";

import { useEffect, useRef } from "react";

// What the section does when it is used: plain JavaScript, the same as in the HTML version.
// It is not rendered as a <script>: React would not run it in the browser. The component runs
// it once, when the section is on the page.
const script = `
(function () {
  var TK = '[data-tk-section="navbar-4"]',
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

export default function Navbar4() {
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
      data-tk-section="navbar-4"
    >
      <div className="p-3 @min-[860px]/hero:py-4 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))]">
        <header className="relative z-1 flex items-center justify-between gap-4 bg-card shadow-tk-float pt-2 pr-2 pb-2 pl-4 rounded-[calc(var(--radius)*1.6)] @min-[860px]/hero:pt-2.5 @min-[860px]/hero:pr-2.5 @min-[860px]/hero:pb-2.5 @min-[860px]/hero:pl-5 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)] @min-[1024px]/hero:grid @min-[1024px]/hero:grid-cols-[minmax(max-content,1fr)_auto_minmax(max-content,1fr)]">
          <div className="flex items-center gap-2 min-w-0 @min-[1024px]/hero:gap-[min(32px,2.5cqw)]">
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
            <span
              className="hidden flex-none w-[1px] h-4 bg-tk-secondary-line @min-[1024px]/hero:block"
              aria-hidden="true"
            />
          </div>
          <nav aria-label="Main">
            <ul className="hidden items-center gap-0.5 list-none @min-[1024px]/hero:flex">
              <li>
                <a
                  className="text-tk-nav-ink inline-flex items-center gap-1.5 bg-none not-italic font-medium text-sm/5 font-sans whitespace-nowrap cursor-pointer py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground hover:[background-color:var(--mute)] aria-[current=page]:text-foreground aria-[current=page]:bg-card aria-[current=page]:shadow-[inset_0_0_0_1px_var(--border)]"
                  href="#"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  className="text-tk-nav-ink inline-flex items-center gap-1.5 bg-none not-italic font-medium text-sm/5 font-sans whitespace-nowrap cursor-pointer py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground hover:[background-color:var(--mute)] aria-[current=page]:text-foreground aria-[current=page]:bg-card aria-[current=page]:shadow-[inset_0_0_0_1px_var(--border)]"
                  href="#"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  className="text-tk-nav-ink inline-flex items-center gap-1.5 bg-none not-italic font-medium text-sm/5 font-sans whitespace-nowrap cursor-pointer py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground hover:[background-color:var(--mute)] aria-[current=page]:text-foreground aria-[current=page]:bg-card aria-[current=page]:shadow-[inset_0_0_0_1px_var(--border)]"
                  href="#"
                >
                  Contact
                  <svg
                    className="w-3.5 h-3.5 stroke-current opacity-60 [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                  >
                    <path d="M5 11l6-6M6 5h5v5" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  className="text-tk-nav-ink inline-flex items-center gap-1.5 bg-none not-italic font-medium text-sm/5 font-sans whitespace-nowrap cursor-pointer py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground hover:[background-color:var(--mute)] aria-[current=page]:text-foreground aria-[current=page]:bg-card aria-[current=page]:shadow-[inset_0_0_0_1px_var(--border)]"
                  href="#"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  className="text-tk-nav-ink inline-flex items-center gap-1.5 bg-none not-italic font-medium text-sm/5 font-sans whitespace-nowrap cursor-pointer py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground hover:[background-color:var(--mute)] aria-[current=page]:text-foreground aria-[current=page]:bg-card aria-[current=page]:shadow-[inset_0_0_0_1px_var(--border)]"
                  href="#"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  className="text-tk-nav-ink inline-flex items-center gap-1.5 bg-none not-italic font-medium text-sm/5 font-sans whitespace-nowrap cursor-pointer py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground hover:[background-color:var(--mute)] aria-[current=page]:text-foreground aria-[current=page]:bg-card aria-[current=page]:shadow-[inset_0_0_0_1px_var(--border)]"
                  href="#"
                >
                  Pricing
                </a>
              </li>
            </ul>
          </nav>
          <div className="flex items-center gap-2 min-w-0 @min-[1024px]/hero:gap-[min(32px,2.5cqw)] @min-[1024px]/hero:justify-self-end">
            <span
              className="hidden flex-none w-[1px] h-4 bg-tk-secondary-line @min-[1024px]/hero:block"
              aria-hidden="true"
            />
            <div className="flex items-center gap-2 min-w-0">
              <a
                className="text-secondary-foreground hidden items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] py-2 px-3 rounded-(--radius) @min-[1024px]/hero:inline-flex focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                href="#"
              >
                Log in
              </a>
              <a
                className="text-primary-foreground hidden items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer py-2 px-3 rounded-(--radius) @min-[390px]/hero:inline-flex focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                href="#"
              >
                Try free
                <span style={{ fontWeight: "400", opacity: "0.62" }}>
                  14 days
                </span>
              </a>
              <button
                className="w-9 h-9 text-foreground relative flex-none bg-none cursor-pointer leading-[normal] rounded-(--radius) @min-[860px]/hero:block @min-[1024px]/hero:hidden focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] aria-[expanded=true]:[background-color:var(--mute)] before:content-[''] before:absolute before:left-[9px] before:w-4.5 before:h-0.5 before:top-3.5 before:[background:linear-gradient(currentcolor,currentcolor)_center_top_/_100%_1.5px_no-repeat] before:[transform-origin:50%_0.75px] before:[transition:top_0.18s,transform_0.18s] aria-[expanded=true]:before:top-[17.25px] aria-[expanded=true]:before:[transform:rotate(45deg)] motion-reduce:before:transition-none after:content-[''] after:absolute after:left-[9px] after:w-4.5 after:h-0.5 after:top-[21px] after:[background:linear-gradient(currentcolor,currentcolor)_center_top_/_100%_1.5px_no-repeat] after:[transform-origin:50%_0.75px] after:[transition:top_0.18s,transform_0.18s] aria-[expanded=true]:after:top-[17.25px] aria-[expanded=true]:after:[transform:rotate(-45deg)] motion-reduce:after:transition-none"
                type="button"
                data-nav-toggle=""
                aria-expanded="false"
                aria-controls="nv-menu-4"
                aria-label="Menu"
              />
            </div>
          </div>
        </header>
        <div
          className="grid gap-2 mt-2 bg-card shadow-tk-float p-2 rounded-[calc(var(--radius)*1.6)] @min-[1024px]/hero:hidden"
          id="nv-menu-4"
          data-nav-sheet=""
          hidden
        >
          <nav aria-label="Menu">
            <ul className="grid gap-0.5 list-none">
              <li>
                <a
                  className="text-tk-nav-ink flex items-center gap-1.5 text-sm/5 font-medium py-2.5 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground hover:[background:color-mix(in_srgb,var(--foreground)_7%,transparent)] aria-[current=page]:text-foreground aria-[current=page]:[background:color-mix(in_srgb,var(--foreground)_7%,transparent)]"
                  href="#"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  className="text-tk-nav-ink flex items-center gap-1.5 text-sm/5 font-medium py-2.5 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground hover:[background:color-mix(in_srgb,var(--foreground)_7%,transparent)] aria-[current=page]:text-foreground aria-[current=page]:[background:color-mix(in_srgb,var(--foreground)_7%,transparent)]"
                  href="#"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  className="text-tk-nav-ink flex items-center gap-1.5 text-sm/5 font-medium py-2.5 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground hover:[background:color-mix(in_srgb,var(--foreground)_7%,transparent)] aria-[current=page]:text-foreground aria-[current=page]:[background:color-mix(in_srgb,var(--foreground)_7%,transparent)]"
                  href="#"
                >
                  Contact
                  <svg
                    className="w-3.5 h-3.5 opacity-60 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                  >
                    <path d="M5 11l6-6M6 5h5v5" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  className="text-tk-nav-ink flex items-center gap-1.5 text-sm/5 font-medium py-2.5 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground hover:[background:color-mix(in_srgb,var(--foreground)_7%,transparent)] aria-[current=page]:text-foreground aria-[current=page]:[background:color-mix(in_srgb,var(--foreground)_7%,transparent)]"
                  href="#"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  className="text-tk-nav-ink flex items-center gap-1.5 text-sm/5 font-medium py-2.5 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground hover:[background:color-mix(in_srgb,var(--foreground)_7%,transparent)] aria-[current=page]:text-foreground aria-[current=page]:[background:color-mix(in_srgb,var(--foreground)_7%,transparent)]"
                  href="#"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  className="text-tk-nav-ink flex items-center gap-1.5 text-sm/5 font-medium py-2.5 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground hover:[background:color-mix(in_srgb,var(--foreground)_7%,transparent)] aria-[current=page]:text-foreground aria-[current=page]:[background:color-mix(in_srgb,var(--foreground)_7%,transparent)]"
                  href="#"
                >
                  Pricing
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
              Try free
              <span style={{ fontWeight: "400", opacity: "0.62" }}>
                14 days
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
