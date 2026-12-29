export default function Pricing6() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--success:#2c6a46] [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] dark:[--success:#9ad4ae] @min-[860px]/hero:dark:[--success:#9ad4ae] antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="grid gap-4 justify-items-start @min-[860px]/hero:gap-5">
          <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
            Get full access
          </span>
          <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
            Tailored pricing for every stage of your journey
          </h2>
          <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
            Whether you are a startup or an enterprise, there is a plan that
            follows your growth.
          </p>
        </div>
        <div className="h-8 @min-[860px]/hero:h-12" />
        <div className="grid gap-4 @min-[860px]/hero:grid-flow-col @min-[860px]/hero:auto-cols-[minmax(0px,1fr)] @min-[860px]/hero:grid-rows-[repeat(5,auto)]">
          <article className="flex flex-col gap-5 min-w-0 bg-card shadow-[inset_0_0_0_1px_var(--border)] p-5 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:grid @min-[860px]/hero:row-[1_/_-1] @min-[860px]/hero:grid-rows-[subgrid] @min-[860px]/hero:p-7 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]">
            <div className="grid gap-2 content-start min-w-0">
              <div className="flex flex-wrap items-center gap-y-1.5 gap-x-3 min-h-[24px]">
                <h3 className="font-sans text-balance tracking-[-0.01em] text-base/6 font-semibold text-foreground">
                  Basic
                </h3>
              </div>
              <p className="text-[14px] leading-[1.55] text-muted-foreground text-pretty">
                Essential features at an affordable price.
              </p>
            </div>
            <div className="grid gap-2 content-start">
              <p className="flex flex-wrap items-baseline gap-y-0.5 gap-x-2">
                <span className="font-heading font-normal text-[36px] leading-[40px] tracking-[-0.02em] text-foreground [font-variant-numeric:lining-nums_tabular-nums]">
                  $28
                </span>
                <span className="text-base/6 text-muted-foreground">
                  / month
                </span>
              </p>
            </div>
            <ul className="grid gap-2.5 content-start list-none text-sm/5 text-muted-foreground">
              <li className="flex items-start gap-2.5 min-w-0">
                <svg
                  className="flex-none w-4 h-4 mt-0.5 text-foreground"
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
                <span>10 projects</span>
              </li>
              <li className="flex items-start gap-2.5 min-w-0">
                <svg
                  className="flex-none w-4 h-4 mt-0.5 text-foreground"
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
                <span>Custom branding</span>
              </li>
              <li className="flex items-start gap-2.5 min-w-0">
                <svg
                  className="flex-none w-4 h-4 mt-0.5 text-foreground"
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
                <span>Customer support</span>
              </li>
              <li className="flex items-start gap-2.5 min-w-0">
                <svg
                  className="flex-none w-4 h-4 mt-0.5 text-foreground"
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
                <span>5 integrations</span>
              </li>
              <li className="flex items-start gap-2.5 min-w-0">
                <svg
                  className="flex-none w-4 h-4 mt-0.5 text-foreground"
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
                <span>Data security</span>
              </li>
            </ul>
            <a
              className="text-secondary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] py-2 px-3 rounded-(--radius) [place-self:flex-start_start] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              All features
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
            <div className="grid gap-2.5 mt-auto @min-[860px]/hero:self-end">
              <a
                className="text-secondary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] w-full py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                href="#"
              >
                Purchase
              </a>
              <p className="text-xs/4 text-tk-faint">Cancel any time.</p>
            </div>
          </article>
          <article className="flex flex-col gap-5 min-w-0 shadow-none text-foreground p-5 rounded-[calc(var(--radius)*1.8)] [background:rgb(27,26,23)] [--background:#1b1a17] [--foreground:#f0f0f0] [--muted-foreground:#c0c0c0] [--tk-faint:#9a9a9a] [--card:#ffffff14] [--border:#ffffff26] [--mute:#ffffff14] [--secondary:#ffffff12] [--secondary-foreground:#f0f0f0] [--tk-secondary-line:#ffffff3d] [--primary:#f0f0f0] [--primary-foreground:#141414] [--success:#9ad4ae] dark:[background:rgb(250,250,250)] dark:[--background:#fafafa] dark:[--foreground:#1b1a17] dark:[--muted-foreground:#55544d] dark:[--tk-faint:#6b6a61] dark:[--card:#ffffff] dark:[--border:#1b1a1722] dark:[--mute:#1b1a170d] dark:[--secondary:#ffffff] dark:[--secondary-foreground:#1b1a17] dark:[--tk-secondary-line:#1b1a1726] dark:[--primary:#1b1a17] dark:[--primary-foreground:#fbfaf5] dark:[--success:#2c6a46] @min-[860px]/hero:grid @min-[860px]/hero:row-[1_/_-1] @min-[860px]/hero:grid-rows-[subgrid] @min-[860px]/hero:p-7 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)] @min-[860px]/hero:dark:[background:rgb(250,250,250)] @min-[860px]/hero:dark:[--background:#fafafa] @min-[860px]/hero:dark:[--foreground:#1b1a17] @min-[860px]/hero:dark:[--muted-foreground:#55544d] @min-[860px]/hero:dark:[--tk-faint:#6b6a61] @min-[860px]/hero:dark:[--card:#ffffff] @min-[860px]/hero:dark:[--border:#1b1a1722] @min-[860px]/hero:dark:[--mute:#1b1a170d] @min-[860px]/hero:dark:[--secondary:#ffffff] @min-[860px]/hero:dark:[--secondary-foreground:#1b1a17] @min-[860px]/hero:dark:[--tk-secondary-line:#1b1a1726] @min-[860px]/hero:dark:[--primary:#1b1a17] @min-[860px]/hero:dark:[--primary-foreground:#fbfaf5] @min-[860px]/hero:dark:[--success:#2c6a46]">
            <div className="grid gap-2 content-start min-w-0">
              <div className="flex flex-wrap items-center gap-y-1.5 gap-x-3 min-h-[24px]">
                <h3 className="font-sans text-balance tracking-[-0.01em] text-base/6 font-semibold text-foreground">
                  Pro
                </h3>
                <span className="inline-flex items-center text-sm/5 font-medium whitespace-nowrap text-primary-foreground bg-primary shadow-none py-0.5 px-2 rounded-full">
                  most popular
                </span>
              </div>
              <p className="text-[14px] leading-[1.55] text-muted-foreground text-pretty">
                Advanced features for enhanced productivity.
              </p>
            </div>
            <div className="grid gap-2 content-start">
              <p className="flex flex-wrap items-baseline gap-y-0.5 gap-x-2">
                <span className="font-heading font-normal text-[36px] leading-[40px] tracking-[-0.02em] text-foreground [font-variant-numeric:lining-nums_tabular-nums]">
                  $38
                </span>
                <span className="text-base/6 text-muted-foreground">
                  / month
                </span>
              </p>
              <p className="flex items-center gap-2 text-sm/5 font-medium [color:var(--success)]">
                <svg
                  className="flex-none w-4 h-4 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                >
                  <rect x="3" y="7.2" width="10" height="6.3" rx="1.6" />
                  <path d="M5.4 7.2V4.9a2.6 2.6 0 0 1 5.1-.7" />
                </svg>
                30 days free trial included
              </p>
            </div>
            <ul className="grid gap-2.5 content-start list-none text-sm/5 text-muted-foreground">
              <li className="flex items-start gap-2.5 min-w-0">
                <svg
                  className="flex-none w-4 h-4 mt-0.5 text-foreground"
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
                <span>10 projects</span>
              </li>
              <li className="flex items-start gap-2.5 min-w-0">
                <svg
                  className="flex-none w-4 h-4 mt-0.5 text-foreground"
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
                <span>Custom branding</span>
              </li>
              <li className="flex items-start gap-2.5 min-w-0">
                <svg
                  className="flex-none w-4 h-4 mt-0.5 text-foreground"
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
                <span>Customer support</span>
              </li>
              <li className="flex items-start gap-2.5 min-w-0">
                <svg
                  className="flex-none w-4 h-4 mt-0.5 text-foreground"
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
                <span>10 integrations</span>
              </li>
              <li className="flex items-start gap-2.5 min-w-0">
                <svg
                  className="flex-none w-4 h-4 mt-0.5 text-foreground"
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
                <span>Data security</span>
              </li>
            </ul>
            <a
              className="text-secondary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] py-2 px-3 rounded-(--radius) [place-self:flex-start_start] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              All features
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
            <div className="grid gap-2.5 mt-auto @min-[860px]/hero:self-end">
              <a
                className="text-primary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer w-full py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                href="#"
              >
                Purchase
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
              <p className="text-xs/4 text-tk-faint">
                No charge during the trial.
              </p>
            </div>
          </article>
          <article className="flex flex-col gap-5 min-w-0 bg-card shadow-[inset_0_0_0_1px_var(--border)] p-5 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:grid @min-[860px]/hero:row-[1_/_-1] @min-[860px]/hero:grid-rows-[subgrid] @min-[860px]/hero:p-7 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]">
            <div className="grid gap-2 content-start min-w-0">
              <div className="flex flex-wrap items-center gap-y-1.5 gap-x-3 min-h-[24px]">
                <h3 className="font-sans text-balance tracking-[-0.01em] text-base/6 font-semibold text-foreground">
                  Premium
                </h3>
              </div>
              <p className="text-[14px] leading-[1.55] text-muted-foreground text-pretty">
                Comprehensive solutions for growing businesses.
              </p>
            </div>
            <div className="grid gap-2 content-start">
              <p className="flex flex-wrap items-baseline gap-y-0.5 gap-x-2">
                <span className="font-heading font-normal text-[36px] leading-[40px] tracking-[-0.02em] text-foreground [font-variant-numeric:lining-nums_tabular-nums]">
                  $48
                </span>
                <span className="text-base/6 text-muted-foreground">
                  / month
                </span>
              </p>
            </div>
            <ul className="grid gap-2.5 content-start list-none text-sm/5 text-muted-foreground">
              <li className="flex items-start gap-2.5 min-w-0">
                <svg
                  className="flex-none w-4 h-4 mt-0.5 text-foreground"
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
                <span>Unlimited projects</span>
              </li>
              <li className="flex items-start gap-2.5 min-w-0">
                <svg
                  className="flex-none w-4 h-4 mt-0.5 text-foreground"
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
                <span>Custom branding</span>
              </li>
              <li className="flex items-start gap-2.5 min-w-0">
                <svg
                  className="flex-none w-4 h-4 mt-0.5 text-foreground"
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
                <span>Customer support</span>
              </li>
              <li className="flex items-start gap-2.5 min-w-0">
                <svg
                  className="flex-none w-4 h-4 mt-0.5 text-foreground"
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
                <span>15 integrations</span>
              </li>
              <li className="flex items-start gap-2.5 min-w-0">
                <svg
                  className="flex-none w-4 h-4 mt-0.5 text-foreground"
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
                <span>Data security</span>
              </li>
            </ul>
            <a
              className="text-secondary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] py-2 px-3 rounded-(--radius) [place-self:flex-start_start] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              All features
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
            <div className="grid gap-2.5 mt-auto @min-[860px]/hero:self-end">
              <a
                className="text-secondary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] w-full py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                href="#"
              >
                Purchase
              </a>
              <p className="text-xs/4 text-tk-faint">
                Onboarding call included.
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
