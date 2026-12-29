export default function Footer2() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left antialiased">
      <footer className="relative overflow-hidden text-sm/5 text-foreground pt-12 px-5 pb-7 @min-[860px]/hero:pt-18 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-9">
        <div className="relative grid gap-8 @min-[860px]/hero:gap-10">
          <div className="grid gap-5 @min-[860px]/hero:grid-cols-[1fr_auto] @min-[860px]/hero:items-end">
            <div>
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
              <p className="mt-3 max-w-[26em] text-muted-foreground">
                Product news once a month. No spam.
              </p>
            </div>
            <form className="flex gap-2 w-full max-w-[420px] flex-wrap @min-[860px]/hero:w-105">
              <label
                className="flex-[9999_1_176px] min-w-0 flex items-center gap-2 bg-card shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] text-tk-faint cursor-text py-2.5 px-3 rounded-(--radius) focus-within:shadow-[inset_0_0_0_1.5px_var(--foreground)]"
                htmlFor="email-f2"
              >
                <svg
                  className="flex-none w-4 h-4"
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                >
                  <path
                    d="M2.25 4.25h11.5v7.5H2.25zM2.5 4.75 8 8.9l5.5-4.15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="absolute w-[1px] h-[1px] overflow-hidden whitespace-nowrap [clip-path:inset(50%)]">
                  Email address
                </span>
                <input
                  className="[outline:0px] flex-auto w-full min-w-0 bg-none text-sm/5 font-medium text-foreground not-italic focus-visible:outline-offset-[2px] placeholder:text-tk-faint placeholder:opacity-100"
                  id="email-f2"
                  type="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                />
              </label>
              <button
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer text-primary-foreground flex-[1_0_auto] not-italic py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                type="submit"
              >
                Subscribe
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
            </form>
          </div>
          <div className="h-[1px] bg-border" />
          <div className="grid grid-cols-2 gap-y-8 gap-x-6 items-start @min-[860px]/hero:grid-cols-4">
            <div>
              <h3 className="font-sans mb-4 text-balance tracking-[0px] text-sm/5 font-semibold text-foreground">
                Product
              </h3>
              <ul className="list-none grid gap-1.5">
                <li className="flex flex-wrap items-center gap-1.5">
                  <a
                    className="text-muted-foreground font-medium whitespace-nowrap focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                    href="#"
                  >
                    Home
                  </a>
                  <span className="text-xs/4 font-medium whitespace-nowrap text-foreground bg-card shadow-[inset_0_0_0_1px_var(--border)] py-0.5 px-2 rounded-full">
                    We’re hiring
                  </span>
                </li>
                <li className="flex flex-wrap items-center gap-1.5">
                  <a
                    className="text-muted-foreground font-medium whitespace-nowrap focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                    href="#"
                  >
                    Features
                  </a>
                </li>
                <li className="flex flex-wrap items-center gap-1.5">
                  <a
                    className="text-muted-foreground font-medium whitespace-nowrap focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                    href="#"
                  >
                    Blog
                  </a>
                </li>
                <li className="flex flex-wrap items-center gap-1.5">
                  <a
                    className="text-muted-foreground font-medium whitespace-nowrap focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                    href="#"
                  >
                    Services
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-sans mb-4 text-balance tracking-[0px] text-sm/5 font-semibold text-foreground">
                Offers
              </h3>
              <ul className="list-none grid gap-1.5">
                <li className="flex flex-wrap items-center gap-1.5">
                  <a
                    className="text-muted-foreground font-medium whitespace-nowrap focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                    href="#"
                  >
                    Overview
                  </a>
                </li>
                <li className="flex flex-wrap items-center gap-1.5">
                  <a
                    className="text-muted-foreground font-medium whitespace-nowrap focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                    href="#"
                  >
                    Financial modeling
                  </a>
                </li>
                <li className="flex flex-wrap items-center gap-1.5">
                  <a
                    className="text-muted-foreground font-medium whitespace-nowrap focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                    href="#"
                  >
                    Expense tracking
                  </a>
                  <span className="text-xs/4 font-medium whitespace-nowrap text-foreground bg-card shadow-[inset_0_0_0_1px_var(--border)] py-0.5 px-2 rounded-full">
                    Soon
                  </span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-sans mb-4 text-balance tracking-[0px] text-sm/5 font-semibold text-foreground">
                Services
              </h3>
              <ul className="list-none grid gap-1.5">
                <li className="flex flex-wrap items-center gap-1.5">
                  <a
                    className="text-muted-foreground font-medium whitespace-nowrap focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                    href="#"
                  >
                    Design process
                  </a>
                </li>
                <li className="flex flex-wrap items-center gap-1.5">
                  <a
                    className="text-muted-foreground font-medium whitespace-nowrap focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                    href="#"
                  >
                    Business process
                  </a>
                </li>
                <li className="flex flex-wrap items-center gap-1.5">
                  <a
                    className="text-muted-foreground font-medium whitespace-nowrap focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                    href="#"
                  >
                    Rewards
                  </a>
                  <span className="text-xs/4 font-medium whitespace-nowrap text-foreground bg-card shadow-[inset_0_0_0_1px_var(--border)] py-0.5 px-2 rounded-full">
                    Beta
                  </span>
                </li>
                <li className="flex flex-wrap items-center gap-1.5">
                  <a
                    className="text-muted-foreground font-medium whitespace-nowrap focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                    href="#"
                  >
                    Pricing
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-sans mb-4 text-balance tracking-[0px] text-sm/5 font-semibold text-foreground">
                Customer
              </h3>
              <ul className="list-none grid gap-1.5">
                <li className="flex flex-wrap items-center gap-1.5">
                  <a
                    className="text-muted-foreground font-medium whitespace-nowrap focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                    href="#"
                  >
                    Contact
                  </a>
                </li>
                <li className="flex flex-wrap items-center gap-1.5">
                  <a
                    className="text-muted-foreground font-medium whitespace-nowrap focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                    href="#"
                  >
                    Terms of use
                  </a>
                </li>
                <li className="flex flex-wrap items-center gap-1.5">
                  <a
                    className="text-muted-foreground font-medium whitespace-nowrap focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                    href="#"
                  >
                    Privacy policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="h-[1px] bg-border" />
          <div className="flex flex-wrap items-center justify-between gap-y-4 gap-x-6">
            <p className="font-medium text-muted-foreground">
              © 2026 saaslandings. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-y-3 gap-x-4">
              <a
                className="text-primary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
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
              <ul className="list-none -mx-2 flex gap-0.5">
                <li>
                  <a
                    className="text-foreground grid place-items-center w-9 h-9 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                    href="#"
                    aria-label="X"
                  >
                    <svg
                      className="w-5 h-5 stroke-current [fill:none] [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M5 4l14 16M19 4L5 20" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    className="text-foreground grid place-items-center w-9 h-9 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                    href="#"
                    aria-label="Instagram"
                  >
                    <svg
                      className="w-5 h-5 stroke-current [fill:none] [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <rect x="4" y="4" width="16" height="16" rx="4.5" />
                      <circle cx="12" cy="12" r="3.6" />
                      <path d="M16.6 7.4v.1" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    className="text-foreground grid place-items-center w-9 h-9 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                    href="#"
                    aria-label="LinkedIn"
                  >
                    <svg
                      className="w-5 h-5 stroke-current [fill:none] [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <rect x="4" y="4" width="16" height="16" rx="3" />
                      <path d="M8.5 11v5M8.5 8v.1M12 16v-5M12 13.2a2 2 0 0 1 4 0V16" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    className="text-foreground grid place-items-center w-9 h-9 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                    href="#"
                    aria-label="Community"
                  >
                    <svg
                      className="w-5 h-5 stroke-current [fill:none] [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="8.5" />
                      <path d="M8.8 14a4 4 0 0 0 6.4 0M9.5 10v.1M14.5 10v.1" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
