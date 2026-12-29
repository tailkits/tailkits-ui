"use client";

import { useEffect, useRef } from "react";

// What the section does when it is used: plain JavaScript, the same as in the HTML version.
// It is not rendered as a <script>: React would not run it in the browser. The component runs
// it once, when the section is on the page.
const script = `
(function () {
  var TK = '[data-tk-section="reset-password-1"]',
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
    all("" + TK + " [data-thanks]").forEach(function (f) {
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var first = f.querySelector('input:not([type="checkbox"]), textarea');
        if (first && !first.value.trim()) {
          first.focus();
          return;
        }
        var out = f.parentNode.querySelector("[data-thanks-note]");
        if (out) {
          out.hidden = false;
          out.textContent = f.getAttribute("data-thanks");
        }
        all("input, textarea", f).forEach(function (i) {
          if (i.type !== "checkbox") i.value = "";
        });
      });
    });
    all("" + TK + " [data-resend]").forEach(function (p) {
      var b = p.querySelector("button"),
        from = Number(p.getAttribute("data-resend")),
        left = from,
        t;
      function draw() {
        b.disabled = left > 0;
        b.textContent =
          left > 0
            ? "Send it again in 0:" + (left < 10 ? "0" : "") + left
            : "Send it again";
      }
      function tick() {
        t = setInterval(function () {
          left -= 1;
          draw();
          if (left <= 0) clearInterval(t);
        }, 1000);
      }
      function run() {
        clearInterval(t);
        left = from;
        draw();
        tick();
      }
      // the markup already shows the first second, so nothing is written while the page loads
      b.addEventListener("click", run);
      tick();
    });
    all("" + TK + " [data-rp-rules]").forEach(function (form) {
      var pw = form.querySelector("[data-rp-pw]"),
        pw2 = form.querySelector("[data-rp-pw2]"),
        show = form.querySelector("[data-rp-show]");
      var tests = {
        len: function () {
          return pw.value.length >= 8;
        },
        num: function () {
          return /\\d/.test(pw.value);
        },
        same: function () {
          return pw.value.length > 0 && pw.value === pw2.value;
        },
      };
      function check() {
        all("[data-rp-rule]", form).forEach(function (li) {
          li.setAttribute(
            "data-ok",
            tests[li.getAttribute("data-rp-rule")]() ? "true" : "false",
          );
        });
      }
      pw.addEventListener("input", check);
      pw2.addEventListener("input", check);
      show.addEventListener("click", function () {
        var on = pw.type === "password";
        pw.type = on ? "text" : "password";
        pw2.type = pw.type;
        show.setAttribute("aria-pressed", on ? "true" : "false");
        show.textContent = on ? "Hide" : "Show";
      });
      form.addEventListener("submit", function () {
        setTimeout(check, 0);
      });
    });
  })();
})();
`;

export default function ResetPassword1() {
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
      data-tk-section="reset-password-1"
    >
      <section className="relative grid">
        <div className="flex flex-col items-center w-full max-w-[400px] mx-auto text-center py-14 px-5 @min-[860px]/hero:py-24">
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
          <h2 className="font-heading mt-7 text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto]">
            Forgot your password?
          </h2>
          <p className="mt-3 text-[14px] leading-[1.55] text-muted-foreground text-pretty">
            Enter the email you signed up with and we send you a link to choose
            a new one. It works once and for 30 minutes.
          </p>
          <form
            className="grid gap-3.5 w-full mt-7 text-left"
            action="#"
            data-thanks="If that address has an account, a link is on its way."
          >
            <div className="grid gap-1.5 min-w-0">
              <label
                className="text-sm/5 font-medium text-foreground"
                htmlFor="rp1-email"
              >
                Email
              </label>
              <input
                className="[outline:0px] block w-full min-w-0 bg-card shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] not-italic font-medium text-sm/5 font-sans text-foreground py-2.5 px-3 rounded-(--radius) [appearance:none] focus-visible:outline-offset-[2px] focus:shadow-[inset_0_0_0_1.5px_var(--foreground)] placeholder:text-tk-faint placeholder:opacity-100"
                id="rp1-email"
                type="email"
                name="email"
                placeholder="Enter your email"
                autoComplete="email"
              />
            </div>
            <button
              className="inline-flex items-center justify-center gap-2 mt-1.5 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer text-primary-foreground w-full not-italic py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              type="submit"
            >
              Send reset link
            </button>
            <p
              className="text-sm/5 text-tk-faint text-left"
              role="status"
              data-thanks-note=""
              hidden
            />
          </form>
          <a
            className="text-foreground inline-flex items-center gap-1.5 text-sm/5 font-semibold mt-7 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            <svg
              className="w-4 h-4 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
              aria-hidden="true"
              viewBox="0 0 20 20"
            >
              <path d="M16 10H4M8.500 5.500 4 10l4.500 4.500" />
            </svg>
            Back to sign in
          </a>
        </div>
      </section>
    </div>
  );
}
