export default function CaseStudy1() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--logo:color-mix(in_srgb,var(--foreground)_82%,transparent)] antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="grid gap-5 @min-[860px]/hero:gap-8 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_auto] @min-[860px]/hero:items-end">
          <div className="grid gap-4 justify-items-start @min-[860px]/hero:gap-5">
            <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
              <svg
                className="w-3.5 h-3.5 opacity-70 flex-none stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                aria-hidden="true"
                viewBox="0 0 20 20"
              >
                <path d="M3 4h10.500v7H8l-3 2.600V11H3z" />
                <path d="M9.500 13.500H12l3 2.500v-2.500h2V7.500h-1.500" />
              </svg>
              Customer stories
            </span>
            <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
              Teams that ship pages in days, not quarters
            </h2>
            <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
              Three customers, in their own numbers. Each story says what they
              built and what changed after.
            </p>
          </div>
          <div>
            <a
              className="text-secondary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] justify-self-start py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              All customer stories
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
        <ul className="grid gap-8 mt-8 list-none @min-[860px]/hero:gap-6 @min-[860px]/hero:mt-12 @min-[860px]/hero:grid-cols-3">
          <li>
            <a
              className="group grid gap-2 content-start justify-items-start focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              <div className="relative grid min-w-0 mb-3 overflow-hidden aspect-[16/10] place-items-center w-full rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(80%_90%_at_0%_0%,var(--g1)_0%,transparent_70%),radial-gradient(80%_90%_at_100%_100%,var(--g2)_0%,transparent_70%)] [--g0:#eeece6] [--g1:#5fa8a0] [--g2:#f0a060] dark:[--g0:#1f1c17] dark:[--g1:#14504a] dark:[--g2:#744010] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)] @min-[860px]/hero:dark:[--g0:#1f1c17] @min-[860px]/hero:dark:[--g1:#14504a] @min-[860px]/hero:dark:[--g2:#744010]">
                <span
                  className="inline-flex items-center gap-2 flex-none h-8 whitespace-nowrap not-italic font-semibold text-[18px] leading-none font-sans tracking-[-0.02em] [color:var(--logo)]"
                  role="img"
                  aria-label="Rosterly, a sample logo"
                >
                  <svg
                    className="flex-none w-5.5 h-5.5 fill-current"
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                  >
                    <rect x="3" y="3" width="8" height="8" rx="2" />
                    <rect x="13" y="3" width="8" height="8" rx="4" />
                    <rect x="3" y="13" width="8" height="8" rx="4" />
                    <rect x="13" y="13" width="8" height="8" rx="2" />
                  </svg>
                  <span aria-hidden="true">Rosterly</span>
                </span>
              </div>
              <p className="font-sans text-sm/5 font-semibold text-tk-faint">
                Software
              </p>
              <h3 className="font-heading text-balance tracking-[-0.015em] text-[24px] leading-[1.2] font-normal text-foreground group-hover:underline group-hover:underline-offset-[4px]">
                Rosterly launched 40 landing pages in one quarter
              </h3>
              <span className="inline-flex items-center gap-1.5 text-sm/5 font-semibold text-foreground mt-2">
                Read the story
                <svg
                  className="flex-none w-4 h-4"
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
              </span>
            </a>
          </li>
          <li>
            <a
              className="group grid gap-2 content-start justify-items-start focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              <div className="relative grid min-w-0 mb-3 overflow-hidden aspect-[16/10] place-items-center w-full rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(80%_90%_at_100%_0%,var(--g1)_0%,transparent_70%),radial-gradient(80%_90%_at_0%_100%,var(--g2)_0%,transparent_70%)] [--g0:#ecebee] [--g1:#b8a0c8] [--g2:#a0c8b0] dark:[--g0:#1e1c22] dark:[--g1:#4a3060] dark:[--g2:#1e4c30] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)] @min-[860px]/hero:dark:[--g0:#1e1c22] @min-[860px]/hero:dark:[--g1:#4a3060] @min-[860px]/hero:dark:[--g2:#1e4c30]">
                <span
                  className="inline-flex items-center gap-2 flex-none h-8 whitespace-nowrap not-italic font-semibold text-[18px] leading-none font-sans tracking-[-0.02em] [color:var(--logo)]"
                  role="img"
                  aria-label="Stockroom, a sample logo"
                >
                  <svg
                    className="flex-none w-5.5 h-5.5 fill-current"
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M12 2 21 7v10l-9 5-9-5V7z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.400"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 12v9M12 12 4 7.500M12 12l8-4.500"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                  <span aria-hidden="true">Stockroom</span>
                </span>
              </div>
              <p className="font-sans text-sm/5 font-semibold text-tk-faint">
                Commerce
              </p>
              <h3 className="font-heading text-balance tracking-[-0.015em] text-[24px] leading-[1.2] font-normal text-foreground group-hover:underline group-hover:underline-offset-[4px]">
                Stockroom went from three weeks a page to two days
              </h3>
              <span className="inline-flex items-center gap-1.5 text-sm/5 font-semibold text-foreground mt-2">
                Read the story
                <svg
                  className="flex-none w-4 h-4"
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
              </span>
            </a>
          </li>
          <li>
            <a
              className="group grid gap-2 content-start justify-items-start focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              <div className="relative grid min-w-0 mb-3 overflow-hidden aspect-[16/10] place-items-center w-full rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(90%_70%_at_100%_0%,var(--g2)_0%,transparent_70%),radial-gradient(80%_80%_at_0%_100%,var(--g1)_0%,transparent_70%)] [--g0:#f3e9e2] [--g1:#e07898] [--g2:#f0c878] dark:[--g0:#221a16] dark:[--g1:#701c38] dark:[--g2:#6c5010] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)] @min-[860px]/hero:dark:[--g0:#221a16] @min-[860px]/hero:dark:[--g1:#701c38] @min-[860px]/hero:dark:[--g2:#6c5010]">
                <span
                  className="inline-flex items-center gap-2 flex-none h-8 whitespace-nowrap italic font-normal text-[23px] leading-none font-heading tracking-[-0.01em] [color:var(--logo)]"
                  role="img"
                  aria-label="Carewell, a sample logo"
                >
                  <svg
                    className="flex-none w-5.5 h-5.5 fill-current"
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.500 5h3v3.500H17v3h-3.500V17h-3v-3.500H7v-3h3.500z"
                    />
                  </svg>
                  <span aria-hidden="true">Carewell</span>
                </span>
              </div>
              <p className="font-sans text-sm/5 font-semibold text-tk-faint">
                Health
              </p>
              <h3 className="font-heading text-balance tracking-[-0.015em] text-[24px] leading-[1.2] font-normal text-foreground group-hover:underline group-hover:underline-offset-[4px]">
                Carewell doubled its booked demos without hiring a developer
              </h3>
              <span className="inline-flex items-center gap-1.5 text-sm/5 font-semibold text-foreground mt-2">
                Read the story
                <svg
                  className="flex-none w-4 h-4"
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
              </span>
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
