export default function Features1() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--g0:#f1ece0] [--g1:#ffdcc0] [--g2:#c4ecdf] dark:[--g0:#201a14] dark:[--g1:#6a3a16] dark:[--g2:#14503f] @min-[860px]/hero:dark:[--g0:#201a14] @min-[860px]/hero:dark:[--g1:#6a3a16] @min-[860px]/hero:dark:[--g2:#14503f] antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="relative overflow-hidden grid gap-7 py-7 px-5 rounded-[calc(var(--radius)*1.8)] [background:radial-gradient(70%_90%_at_0%_0%,var(--g1)_0%,transparent_72%),radial-gradient(70%_90%_at_100%_100%,var(--g2)_0%,transparent_72%),var(--g0)] @min-[860px]/hero:gap-14 @min-[860px]/hero:grid-cols-[minmax(0px,5fr)_minmax(0px,7fr)] @min-[860px]/hero:items-center @min-[860px]/hero:py-16 @min-[860px]/hero:px-[max(3.5rem,calc(50%_-_36.5rem))] @min-[860px]/hero:rounded-[calc(var(--radius)*2.4)]">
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
              Two things we do better than a spreadsheet.
            </h2>
            <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
              Everything else is the same as the tools you know. These two are
              the reason people switch.
            </p>
          </div>
          <div className="grid gap-4 @min-[860px]/hero:gap-5 @min-[860px]/hero:grid-cols-2">
            <article className="grid gap-2 content-start justify-items-start min-w-0">
              <span className="grid place-items-center w-9 h-9 bg-card shadow-[inset_0_0_0_1px_var(--border)] text-foreground rounded-(--radius)">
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
            <article className="grid gap-2 content-start justify-items-start min-w-0">
              <span className="grid place-items-center w-9 h-9 bg-card shadow-[inset_0_0_0_1px_var(--border)] text-foreground rounded-(--radius)">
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
          </div>
        </div>
      </section>
    </div>
  );
}
