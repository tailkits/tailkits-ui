export default function Careers1() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="grid gap-5 @min-[860px]/hero:gap-8 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_auto] @min-[860px]/hero:items-end">
          <div className="grid gap-4 justify-items-start @min-[860px]/hero:gap-5">
            <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
              <svg
                className="w-3.5 h-3.5 opacity-70 flex-none stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                aria-hidden="true"
                viewBox="0 0 20 20"
              >
                <rect x="2.500" y="6" width="15" height="10.500" rx="2" />
                <path d="M7 6V4.500a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V6M2.500 11h15" />
              </svg>
              Careers
            </span>
            <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
              Nine open roles, one small team
            </h2>
            <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
              We hire slowly and keep people for a long time. Every role is open
              to remote work unless it says otherwise.
            </p>
          </div>
          <div>
            <a
              className="text-secondary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] justify-self-start py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              How we hire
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
        </div>
        <section
          className="mt-7 @min-[860px]/hero:mt-10"
          aria-labelledby="cr1-eng"
        >
          <div className="flex items-baseline justify-between gap-3 pb-3 [border-bottom:1px_solid_var(--tk-secondary-line)]">
            <h3
              className="font-sans text-balance tracking-[-0.01em] text-base/6 font-semibold text-foreground"
              id="cr1-eng"
            >
              Engineering
            </h3>
            <span className="text-sm/5 text-tk-faint">4 roles</span>
          </div>
          <ul className="list-none">
            <li>
              <a
                className="grid grid-cols-[minmax(0px,1fr)_auto] gap-y-0.5 gap-x-4 items-center py-3.5 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_200px_160px_auto] @min-[860px]/hero:gap-y-4 @min-[860px]/hero:py-4.5 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                href="#"
              >
                <b className="text-base/6 font-medium text-foreground">
                  Senior frontend engineer
                </b>
                <span className="col-[1] flex flex-wrap gap-y-0 gap-x-3 text-sm/5 text-muted-foreground @min-[860px]/hero:contents">
                  <span>Remote, Europe</span>
                  <span>Full time</span>
                </span>
                <svg
                  className="flex-none w-4 h-4 stroke-current text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [grid-area:1_/_2_/_3] @min-[860px]/hero:[grid-area:auto]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M4 10h12M11.500 5.500 16 10l-4.500 4.500" />
                </svg>
              </a>
            </li>
            <li className="[border-top:1px_solid_var(--border)]">
              <a
                className="grid grid-cols-[minmax(0px,1fr)_auto] gap-y-0.5 gap-x-4 items-center py-3.5 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_200px_160px_auto] @min-[860px]/hero:gap-y-4 @min-[860px]/hero:py-4.5 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                href="#"
              >
                <b className="text-base/6 font-medium text-foreground">
                  Staff engineer, editor
                </b>
                <span className="col-[1] flex flex-wrap gap-y-0 gap-x-3 text-sm/5 text-muted-foreground @min-[860px]/hero:contents">
                  <span>Lisbon or remote</span>
                  <span>Full time</span>
                </span>
                <svg
                  className="flex-none w-4 h-4 stroke-current text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [grid-area:1_/_2_/_3] @min-[860px]/hero:[grid-area:auto]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M4 10h12M11.500 5.500 16 10l-4.500 4.500" />
                </svg>
              </a>
            </li>
            <li className="[border-top:1px_solid_var(--border)]">
              <a
                className="grid grid-cols-[minmax(0px,1fr)_auto] gap-y-0.5 gap-x-4 items-center py-3.5 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_200px_160px_auto] @min-[860px]/hero:gap-y-4 @min-[860px]/hero:py-4.5 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                href="#"
              >
                <b className="text-base/6 font-medium text-foreground">
                  Site reliability engineer
                </b>
                <span className="col-[1] flex flex-wrap gap-y-0 gap-x-3 text-sm/5 text-muted-foreground @min-[860px]/hero:contents">
                  <span>Remote, Europe</span>
                  <span>Full time</span>
                </span>
                <svg
                  className="flex-none w-4 h-4 stroke-current text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [grid-area:1_/_2_/_3] @min-[860px]/hero:[grid-area:auto]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M4 10h12M11.500 5.500 16 10l-4.500 4.500" />
                </svg>
              </a>
            </li>
            <li className="[border-top:1px_solid_var(--border)]">
              <a
                className="grid grid-cols-[minmax(0px,1fr)_auto] gap-y-0.5 gap-x-4 items-center py-3.5 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_200px_160px_auto] @min-[860px]/hero:gap-y-4 @min-[860px]/hero:py-4.5 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                href="#"
              >
                <b className="text-base/6 font-medium text-foreground">
                  Developer advocate
                </b>
                <span className="col-[1] flex flex-wrap gap-y-0 gap-x-3 text-sm/5 text-muted-foreground @min-[860px]/hero:contents">
                  <span>Remote, Americas</span>
                  <span>Full time</span>
                </span>
                <svg
                  className="flex-none w-4 h-4 stroke-current text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [grid-area:1_/_2_/_3] @min-[860px]/hero:[grid-area:auto]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M4 10h12M11.500 5.500 16 10l-4.500 4.500" />
                </svg>
              </a>
            </li>
          </ul>
        </section>
        <section
          className="mt-7 @min-[860px]/hero:mt-10"
          aria-labelledby="cr1-design"
        >
          <div className="flex items-baseline justify-between gap-3 pb-3 [border-bottom:1px_solid_var(--tk-secondary-line)]">
            <h3
              className="font-sans text-balance tracking-[-0.01em] text-base/6 font-semibold text-foreground"
              id="cr1-design"
            >
              Design
            </h3>
            <span className="text-sm/5 text-tk-faint">2 roles</span>
          </div>
          <ul className="list-none">
            <li>
              <a
                className="grid grid-cols-[minmax(0px,1fr)_auto] gap-y-0.5 gap-x-4 items-center py-3.5 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_200px_160px_auto] @min-[860px]/hero:gap-y-4 @min-[860px]/hero:py-4.5 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                href="#"
              >
                <b className="text-base/6 font-medium text-foreground">
                  Product designer
                </b>
                <span className="col-[1] flex flex-wrap gap-y-0 gap-x-3 text-sm/5 text-muted-foreground @min-[860px]/hero:contents">
                  <span>Lisbon or remote</span>
                  <span>Full time</span>
                </span>
                <svg
                  className="flex-none w-4 h-4 stroke-current text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [grid-area:1_/_2_/_3] @min-[860px]/hero:[grid-area:auto]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M4 10h12M11.500 5.500 16 10l-4.500 4.500" />
                </svg>
              </a>
            </li>
            <li className="[border-top:1px_solid_var(--border)]">
              <a
                className="grid grid-cols-[minmax(0px,1fr)_auto] gap-y-0.5 gap-x-4 items-center py-3.5 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_200px_160px_auto] @min-[860px]/hero:gap-y-4 @min-[860px]/hero:py-4.5 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                href="#"
              >
                <b className="text-base/6 font-medium text-foreground">
                  Brand designer
                </b>
                <span className="col-[1] flex flex-wrap gap-y-0 gap-x-3 text-sm/5 text-muted-foreground @min-[860px]/hero:contents">
                  <span>Lisbon</span>
                  <span>Contract, 6 months</span>
                </span>
                <svg
                  className="flex-none w-4 h-4 stroke-current text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [grid-area:1_/_2_/_3] @min-[860px]/hero:[grid-area:auto]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M4 10h12M11.500 5.500 16 10l-4.500 4.500" />
                </svg>
              </a>
            </li>
          </ul>
        </section>
        <section
          className="mt-7 @min-[860px]/hero:mt-10"
          aria-labelledby="cr1-growth"
        >
          <div className="flex items-baseline justify-between gap-3 pb-3 [border-bottom:1px_solid_var(--tk-secondary-line)]">
            <h3
              className="font-sans text-balance tracking-[-0.01em] text-base/6 font-semibold text-foreground"
              id="cr1-growth"
            >
              Growth
            </h3>
            <span className="text-sm/5 text-tk-faint">3 roles</span>
          </div>
          <ul className="list-none">
            <li>
              <a
                className="grid grid-cols-[minmax(0px,1fr)_auto] gap-y-0.5 gap-x-4 items-center py-3.5 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_200px_160px_auto] @min-[860px]/hero:gap-y-4 @min-[860px]/hero:py-4.5 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                href="#"
              >
                <b className="text-base/6 font-medium text-foreground">
                  Support lead
                </b>
                <span className="col-[1] flex flex-wrap gap-y-0 gap-x-3 text-sm/5 text-muted-foreground @min-[860px]/hero:contents">
                  <span>Remote, Europe</span>
                  <span>Full time</span>
                </span>
                <svg
                  className="flex-none w-4 h-4 stroke-current text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [grid-area:1_/_2_/_3] @min-[860px]/hero:[grid-area:auto]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M4 10h12M11.500 5.500 16 10l-4.500 4.500" />
                </svg>
              </a>
            </li>
            <li className="[border-top:1px_solid_var(--border)]">
              <a
                className="grid grid-cols-[minmax(0px,1fr)_auto] gap-y-0.5 gap-x-4 items-center py-3.5 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_200px_160px_auto] @min-[860px]/hero:gap-y-4 @min-[860px]/hero:py-4.5 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                href="#"
              >
                <b className="text-base/6 font-medium text-foreground">
                  Lifecycle marketer
                </b>
                <span className="col-[1] flex flex-wrap gap-y-0 gap-x-3 text-sm/5 text-muted-foreground @min-[860px]/hero:contents">
                  <span>Remote</span>
                  <span>Full time</span>
                </span>
                <svg
                  className="flex-none w-4 h-4 stroke-current text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [grid-area:1_/_2_/_3] @min-[860px]/hero:[grid-area:auto]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M4 10h12M11.500 5.500 16 10l-4.500 4.500" />
                </svg>
              </a>
            </li>
            <li className="[border-top:1px_solid_var(--border)]">
              <a
                className="grid grid-cols-[minmax(0px,1fr)_auto] gap-y-0.5 gap-x-4 items-center py-3.5 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_200px_160px_auto] @min-[860px]/hero:gap-y-4 @min-[860px]/hero:py-4.5 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                href="#"
              >
                <b className="text-base/6 font-medium text-foreground">
                  Technical writer
                </b>
                <span className="col-[1] flex flex-wrap gap-y-0 gap-x-3 text-sm/5 text-muted-foreground @min-[860px]/hero:contents">
                  <span>Remote</span>
                  <span>Part time</span>
                </span>
                <svg
                  className="flex-none w-4 h-4 stroke-current text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [grid-area:1_/_2_/_3] @min-[860px]/hero:[grid-area:auto]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M4 10h12M11.500 5.500 16 10l-4.500 4.500" />
                </svg>
              </a>
            </li>
          </ul>
        </section>
      </section>
    </div>
  );
}
