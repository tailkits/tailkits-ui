"use client";

import { useEffect, useRef } from "react";

// What the section does when it is used: plain JavaScript, the same as in the HTML version.
// It is not rendered as a <script>: React would not run it in the browser. The component runs
// it once, when the section is on the page.
const script = `
(function () {
  var TK = '[data-tk-section="announcement-bar-6"]',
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
    var still =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    all("" + TK + "").forEach(function (tk) {
      var bar =
          tk.querySelector("[data-barwrap]") ||
          tk.querySelector("[data-bar]"),
        back = tk.querySelector(".ab-back");
      if (!bar || !back) return;
      all("[data-close]", tk).forEach(function (b) {
        b.addEventListener("click", function () {
          bar.hidden = true;
          back.hidden = false;
          back.querySelector("button").focus();
        });
      });
      back
        .querySelector("[data-restore]")
        .addEventListener("click", function () {
          bar.hidden = false;
          back.hidden = true;
          var x = tk.querySelector("[data-close]");
          if (x) x.focus();
        });
    });
    all("" + TK + " [data-count]").forEach(function (el) {
      var left = Number(el.getAttribute("data-count")),
        cells = all("b", el);
      function two(n) {
        return (n < 10 ? "0" : "") + n;
      }
      function draw() {
        var d = Math.floor(left / 86400),
          h = Math.floor((left % 86400) / 3600),
          m = Math.floor((left % 3600) / 60),
          s = left % 60;
        [d, h, m, s].forEach(function (v, i) {
          if (cells[i]) cells[i].textContent = two(v);
        });
      }
      draw();
      setInterval(function () {
        if (left > 0) {
          left -= 1;
          draw();
        }
      }, 1000);
    });
    all("" + TK + " [data-copy]").forEach(function (b) {
      var said = b.closest("" + TK + "").querySelector("[data-said]"),
        label = b.querySelector("span"),
        code = b.getAttribute("data-copy"),
        t;
      function done(ok) {
        if (ok) {
          b.setAttribute("data-done", "");
          label.textContent = "Copied";
          if (said) said.textContent = "";
        } else if (said) {
          said.textContent = "Press Ctrl or Cmd and C to copy.";
        }
        clearTimeout(t);
        t = setTimeout(function () {
          b.removeAttribute("data-done");
          label.textContent = code;
          if (said) said.textContent = "";
        }, 2200);
      }
      function old() {
        try {
          var ta = document.createElement("textarea");
          ta.value = code;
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
      b.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(
            function () {
              done(true);
            },
            function () {
              done(old());
            },
          );
        } else {
          done(old());
        }
      });
    });
    all("" + TK + " [data-msgs]").forEach(function (box) {
      var bar = box.closest("[data-bar]"),
        msgs = all("[data-msg]", box),
        count = bar.querySelector("[data-count-of]"),
        at = 0,
        auto = !still,
        over = false;
      function show(i) {
        at = (i + msgs.length) % msgs.length;
        msgs.forEach(function (m, k) {
          m.hidden = k !== at;
        });
        if (count) count.textContent = at + 1 + " / " + msgs.length;
      }
      all("[data-step]", bar).forEach(function (b) {
        b.addEventListener("click", function () {
          auto = false;
          box.setAttribute("aria-live", "polite");
          show(at + Number(b.getAttribute("data-step")));
        });
      });
      ["mouseenter", "focusin"].forEach(function (e) {
        bar.addEventListener(e, function () {
          over = true;
        });
      });
      ["mouseleave", "focusout"].forEach(function (e) {
        bar.addEventListener(e, function () {
          over = false;
        });
      });
      setInterval(function () {
        if (auto && !over) show(at + 1);
      }, 6000);
    });
    all("" + TK + " [data-pause]").forEach(function (b) {
      var tick = b.closest("[data-bar]").querySelector("[data-tick]");
      b.addEventListener("click", function () {
        var paused = !tick.hasAttribute("data-paused");
        tick.toggleAttribute("data-paused", paused);
        b.setAttribute("aria-pressed", paused ? "true" : "false");
        b.setAttribute(
          "aria-label",
          (paused ? "Play" : "Pause") + " the ticker",
        );
      });
    });
    all("" + TK + " [data-apply]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (b.getAttribute("aria-pressed") === "true") return;
        b.setAttribute("aria-pressed", "true");
        b.innerHTML =
          '<svg aria-hidden="true" viewBox="0 0 16 16"><path d="M3.5 8.5 6.5 11.5 12.5 4.5"/></svg><span>Discount applied</span>';
      });
    });
    all("" + TK + " [data-more]").forEach(function (b) {
      var panel = document.getElementById(b.getAttribute("aria-controls"));
      b.addEventListener("click", function () {
        var open = b.getAttribute("aria-expanded") !== "true";
        b.setAttribute("aria-expanded", open ? "true" : "false");
        panel.hidden = !open;
      });
    });
  })();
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

export default function AnnouncementBar6() {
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
      className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--track:color-mix(in_srgb,var(--foreground)_9%,transparent)] antialiased"
      data-tk-section="announcement-bar-6"
    >
      <div
        className="[--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--track:color-mix(in_srgb,var(--foreground)_9%,transparent)] relative flex items-start gap-2 min-h-[40px] bg-background text-foreground text-sm/5 font-medium pt-2 pr-3 pb-2 pl-5 [--background:#1b1a17] [--foreground:#f0f0f0] [--muted-foreground:#c0c0c0] [--tk-faint:#9a9a9a] [--card:#2a2823] [--border:#ffffff24] [--primary:#f0f0f0] [--primary-foreground:#1b1a17] [--tk-ph-line:#ffffff3d] [--secondary:#ffffff12] [--tk-secondary-line:#ffffff3d] dark:[--background:#fafafa] dark:[--foreground:#1b1a17] dark:[--muted-foreground:#55544d] dark:[--tk-faint:#6b6a61] dark:[--card:#ffffff] dark:[--border:#1b1a1722] dark:[--primary:#1b1a17] dark:[--primary-foreground:#fbfaf5] dark:[--tk-ph-line:#1b1a1738] dark:[--secondary:#ffffff] dark:[--tk-secondary-line:#1b1a1726] @min-[390px]/hero:dark:[--background:#fafafa] @min-[390px]/hero:dark:[--foreground:#1b1a17] @min-[390px]/hero:dark:[--muted-foreground:#55544d] @min-[390px]/hero:dark:[--tk-faint:#6b6a61] @min-[390px]/hero:dark:[--card:#ffffff] @min-[390px]/hero:dark:[--border:#1b1a1722] @min-[390px]/hero:dark:[--primary:#1b1a17] @min-[390px]/hero:dark:[--primary-foreground:#fbfaf5] @min-[390px]/hero:dark:[--tk-ph-line:#1b1a1738] @min-[390px]/hero:dark:[--secondary:#ffffff] @min-[390px]/hero:dark:[--tk-secondary-line:#1b1a1726] @min-[860px]/hero:items-center @min-[860px]/hero:px-[max(5.5rem,calc(50%_-_34.5rem))] @min-[860px]/hero:dark:[--background:#fafafa] @min-[860px]/hero:dark:[--foreground:#1b1a17] @min-[860px]/hero:dark:[--muted-foreground:#55544d] @min-[860px]/hero:dark:[--tk-faint:#6b6a61] @min-[860px]/hero:dark:[--card:#ffffff] @min-[860px]/hero:dark:[--border:#1b1a1722] @min-[860px]/hero:dark:[--primary:#1b1a17] @min-[860px]/hero:dark:[--primary-foreground:#fbfaf5] @min-[860px]/hero:dark:[--tk-ph-line:#1b1a1738] @min-[860px]/hero:dark:[--secondary:#ffffff] @min-[860px]/hero:dark:[--tk-secondary-line:#1b1a1726]"
        role="region"
        aria-label="Announcement"
        data-bar=""
      >
        <div className="flex-auto min-w-0 flex flex-wrap items-center gap-2 min-h-[24px] @min-[860px]/hero:gap-x-3 @min-[860px]/hero:justify-center">
          <p className="min-w-0 text-pretty">
            Saaslandings 2.0 is here, with new sections, dark mode and a Figma
            file.
          </p>
          <a
            className="text-foreground inline-flex items-center gap-1.5 flex-none font-medium underline-offset-[4px] whitespace-nowrap underline [text-decoration-thickness:initial] [text-decoration-style:initial] [text-decoration-color:color-mix(in_srgb,var(--foreground)_36%,transparent)] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:[text-decoration-color:currentcolor]"
            href="#"
          >
            See what’s new
            <svg
              className="flex-none w-4 h-4 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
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
        <button
          className="flex-none grid place-items-center w-6 h-6 text-muted-foreground cursor-pointer leading-[normal] rounded-full [background-color:var(--track)] @min-[860px]/hero:-mt-3 @min-[860px]/hero:absolute @min-[860px]/hero:top-[50%] @min-[860px]/hero:right-12 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
          type="button"
          aria-label="Close bar"
          data-close=""
        >
          <svg
            className="flex-none w-4 h-4 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
            aria-hidden="true"
            viewBox="0 0 16 16"
          >
            <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
          </svg>
        </button>
      </div>
      <div
        className="ab-back flex justify-center py-[9px] px-5 [border-bottom:1px_dashed_var(--tk-ph-line)]"
        hidden
      >
        <button
          className="bg-none not-italic font-medium text-sm/5 font-sans text-muted-foreground underline underline-offset-[4px] cursor-pointer focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
          type="button"
          data-restore=""
        >
          {" "}
          Bar closed. Show it again{" "}
        </button>
      </div>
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
            aria-controls="bar-menu-6"
            aria-label="Menu"
          />
        </div>
      </header>
      <div
        className="relative z-2 grid gap-2 mx-3 mb-4 bg-card shadow-tk-float p-2 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:hidden"
        id="bar-menu-6"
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
    </div>
  );
}
