export default function Features19() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--g1:#e7cdf0] [--g2:#cfe4fb] dark:[--g1:#4a2060] dark:[--g2:#1c4066] @min-[860px]/hero:dark:[--g1:#4a2060] @min-[860px]/hero:dark:[--g2:#1c4066] antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div
          className="absolute -z-1 inset-0 [background:radial-gradient(80%_36%_at_100%_100%,var(--g1)_0%,transparent_70%),radial-gradient(70%_30%_at_30%_104%,var(--g2)_0%,transparent_72%)] @min-[860px]/hero:[background:radial-gradient(40%_60%_at_100%_70%,var(--g1)_0%,transparent_70%),radial-gradient(40%_50%_at_60%_104%,var(--g2)_0%,transparent_72%)]"
          aria-hidden="true"
        />
        <div className="grid gap-4 justify-items-start @min-[860px]/hero:gap-5">
          <a
            className="text-secondary-foreground inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] py-1 px-2.5 rounded-full focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            Features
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
          <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[48px] @min-[860px]/hero:leading-[1.08]">
            Two features, explained properly.
          </h2>
          <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
            The ones people ask about in the first call.
          </p>
        </div>
        <div className="mt-8 grid gap-4 @min-[860px]/hero:mt-12 @min-[860px]/hero:gap-5">
          <div className="grid gap-4 bg-card shadow-[inset_0_0_0_1px_var(--border)] p-5 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:gap-10 @min-[860px]/hero:grid-cols-[minmax(0px,5fr)_minmax(0px,4fr)_auto] @min-[860px]/hero:items-center @min-[860px]/hero:py-7 @min-[860px]/hero:px-8 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]">
            <article className="grid gap-y-2 gap-x-3.5 content-start justify-items-start min-w-0 grid-cols-[auto_1fr]">
              <span className="grid place-items-center w-9 h-9 bg-card shadow-[inset_0_0_0_1px_var(--border)] text-foreground row-span-3 rounded-(--radius)">
                <svg
                  className="w-4.5 h-4.5"
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2.5 13.5h11M4.5 11V7.5M8 11V4.5M11.5 11V6.5" />
                </svg>
              </span>
              <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
                Reports that answer back
              </h3>
              <p className="text-[14px] leading-[1.55] text-muted-foreground">
                Ask a question in plain words and get the chart, not a list of
                filters.
              </p>
            </article>
            <ul className="grid gap-2.5 list-none text-sm/5 text-muted-foreground">
              <li className="flex items-center gap-2.5">
                <svg
                  className="flex-none w-4 h-4 text-foreground"
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                >
                  <path
                    d="M3.5 8.5l3 3 6-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Charts from a question
              </li>
              <li className="flex items-center gap-2.5">
                <svg
                  className="flex-none w-4 h-4 text-foreground"
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                >
                  <path
                    d="M3.5 8.5l3 3 6-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Drill down to the rows
              </li>
              <li className="flex items-center gap-2.5">
                <svg
                  className="flex-none w-4 h-4 text-foreground"
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                >
                  <path
                    d="M3.5 8.5l3 3 6-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Share as a live link
              </li>
            </ul>
            <a
              className="text-foreground inline-flex items-center gap-1.5 text-sm/5 font-medium focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              See detail
              <svg
                className="w-3.5 h-3.5"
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
          <div className="grid gap-4 bg-card shadow-[inset_0_0_0_1px_var(--border)] p-5 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:gap-10 @min-[860px]/hero:grid-cols-[minmax(0px,5fr)_minmax(0px,4fr)_auto] @min-[860px]/hero:items-center @min-[860px]/hero:py-7 @min-[860px]/hero:px-8 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]">
            <article className="grid gap-y-2 gap-x-3.5 content-start justify-items-start min-w-0 grid-cols-[auto_1fr]">
              <span className="grid place-items-center w-9 h-9 bg-card shadow-[inset_0_0_0_1px_var(--border)] text-foreground row-span-3 rounded-(--radius)">
                <svg
                  className="w-4.5 h-4.5"
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M8 2.5l5.5 2.8L8 8.1 2.5 5.3zM2.5 8l5.5 2.8L13.5 8M2.5 10.7l5.5 2.8 5.5-2.8" />
                </svg>
              </span>
              <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
                Connects to what you use
              </h3>
              <p className="text-[14px] leading-[1.55] text-muted-foreground">
                Billing, CRM and the warehouse sync on their own, every hour.
              </p>
            </article>
            <ul className="grid gap-2.5 list-none text-sm/5 text-muted-foreground">
              <li className="flex items-center gap-2.5">
                <svg
                  className="flex-none w-4 h-4 text-foreground"
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                >
                  <path
                    d="M3.5 8.5l3 3 6-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Forty connectors
              </li>
              <li className="flex items-center gap-2.5">
                <svg
                  className="flex-none w-4 h-4 text-foreground"
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                >
                  <path
                    d="M3.5 8.5l3 3 6-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Hourly sync
              </li>
              <li className="flex items-center gap-2.5">
                <svg
                  className="flex-none w-4 h-4 text-foreground"
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                >
                  <path
                    d="M3.5 8.5l3 3 6-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Alerts when one breaks
              </li>
            </ul>
            <a
              className="text-foreground inline-flex items-center gap-1.5 text-sm/5 font-medium focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              See detail
              <svg
                className="w-3.5 h-3.5"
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
        </div>
      </section>
    </div>
  );
}
