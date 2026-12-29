export default function Footer1() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--g1:#ecdf9c] [--g2:#a9d0d4] dark:[--g1:#5a4f14] dark:[--g2:#17494f] @min-[860px]/hero:dark:[--g1:#5a4f14] @min-[860px]/hero:dark:[--g2:#17494f] antialiased">
      <footer className="relative overflow-hidden text-sm/5 text-foreground pt-12 px-5 pb-7 @min-[860px]/hero:pt-18 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-9">
        <div
          className="absolute -z-1 pointer-events-none inset-0 [background:radial-gradient(90%_34%_at_0%_100%,var(--g1)_0%,transparent_72%),radial-gradient(90%_30%_at_100%_100%,var(--g2)_0%,transparent_72%)] @min-[860px]/hero:[background:radial-gradient(46%_84%_at_0%_104%,var(--g1)_0%,transparent_70%),radial-gradient(46%_70%_at_100%_112%,var(--g2)_0%,transparent_72%)]"
          aria-hidden="true"
        />
        <div className="relative grid gap-8 @min-[860px]/hero:gap-10">
          <div className="grid gap-8 @min-[860px]/hero:gap-16 @min-[860px]/hero:grid-cols-[minmax(0px,4fr)_minmax(0px,7fr)]">
            <div className="grid gap-4 content-start justify-items-start">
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
              <p className="max-w-[16em] font-heading font-normal text-[18px] leading-[1.3] tracking-[-0.01em] text-foreground text-balance @min-[860px]/hero:text-[20px]">
                Landing pages for finance teams, ready to ship.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-y-8 gap-x-6 items-start @min-[860px]/hero:grid-cols-3">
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
            </div>
          </div>
          <div className="h-[1px] bg-border" />
          <div className="flex flex-wrap items-center justify-between gap-y-4 gap-x-6">
            <p className="font-medium text-muted-foreground">
              © 2026 saaslandings. All rights reserved.
            </p>
            <ul className="list-none flex flex-wrap items-center gap-y-2 gap-x-5">
              <li>
                <a
                  className="text-muted-foreground font-medium whitespace-nowrap focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                  href="#"
                >
                  Terms of use
                </a>
              </li>
              <li>
                <a
                  className="text-muted-foreground font-medium whitespace-nowrap focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                  href="#"
                >
                  Privacy policy
                </a>
              </li>
              <li>
                <a
                  className="text-muted-foreground font-medium whitespace-nowrap focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                  href="#"
                >
                  Contact us
                </a>
              </li>
            </ul>
            <div className="flex flex-wrap items-center gap-y-3 gap-x-4">
              <div
                className="inline-flex gap-0.5 bg-card shadow-[inset_0_0_0_1px_var(--border)] p-[3px] rounded-full"
                role="img"
                aria-label="Theme switch: light, dark, system"
              >
                <span className="grid place-items-center w-7.5 h-7.5 text-background bg-foreground rounded-full dark:text-muted-foreground dark:bg-none @min-[860px]/hero:dark:text-muted-foreground @min-[860px]/hero:dark:bg-none">
                  <svg
                    className="w-4 h-4 stroke-current [fill:none] [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                  </svg>
                </span>
                <span className="grid place-items-center w-7.5 h-7.5 text-muted-foreground rounded-full dark:text-background dark:bg-foreground @min-[860px]/hero:dark:text-background @min-[860px]/hero:dark:bg-foreground">
                  <svg
                    className="w-4 h-4 stroke-current [fill:none] [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
                  </svg>
                </span>
                <span className="grid place-items-center w-7.5 h-7.5 text-muted-foreground rounded-full">
                  <svg
                    className="w-4 h-4 stroke-current [fill:none] [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="12" rx="2" />
                    <path d="M8 20h8M12 16v4" />
                  </svg>
                </span>
              </div>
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
