export default function Download1() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g0:#eeece6] [--g1:#5fa8a0] [--g2:#f0a060] dark:[--g0:#1f1c17] dark:[--g1:#14504a] dark:[--g2:#744010] @min-[860px]/hero:dark:[--g0:#1f1c17] @min-[860px]/hero:dark:[--g1:#14504a] @min-[860px]/hero:dark:[--g2:#744010] antialiased">
      <section className="relative p-3 @min-[860px]/hero:py-6 @min-[860px]/hero:px-[max(1.5rem,calc(50%_-_38.5rem))]">
        <div className="grid overflow-hidden rounded-[calc(var(--radius)*2.2)] [background:radial-gradient(100%_40%_at_100%_100%,var(--g1)_0%,transparent_72%),radial-gradient(90%_34%_at_10%_104%,var(--g2)_0%,transparent_72%),var(--g0)] @min-[860px]/hero:grid-cols-[minmax(0px,6fr)_minmax(0px,5fr)] @min-[860px]/hero:rounded-[calc(var(--radius)*2.8)] @min-[860px]/hero:[background:radial-gradient(50%_90%_at_78%_110%,var(--g1)_0%,transparent_70%),radial-gradient(40%_80%_at_104%_20%,var(--g2)_0%,transparent_72%),var(--g0)]">
          <div className="grid gap-6 justify-items-start pt-8 px-5 @min-[860px]/hero:gap-7 @min-[860px]/hero:self-center @min-[860px]/hero:p-16">
            <div className="grid gap-4 justify-items-start @min-[860px]/hero:gap-5">
              <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
                <svg
                  className="w-3.5 h-3.5 opacity-70 flex-none stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <rect x="5.500" y="2.500" width="9" height="15" rx="2" />
                  <path d="M9 14.500h2" />
                </svg>
                Mobile app
              </span>
              <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
                Your plan, in your pocket
              </h2>
              <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
                Log a session in two taps and pick it up later on the web.
                Everything stays in step.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                className="text-primary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                href="#"
              >
                <svg
                  className="w-4 h-4 flex-none stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 3v9.500M6 9l4 4 4-4M3.500 16.500h13" />
                </svg>
                Download for iPhone
              </a>
              <a
                className="text-secondary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                href="#"
              >
                <svg
                  className="w-4 h-4 flex-none stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 3v9.500M6 9l4 4 4-4M3.500 16.500h13" />
                </svg>
                Download for Android
              </a>
            </div>
            <ul className="flex flex-wrap gap-y-1 gap-x-4 list-none text-sm/5 text-muted-foreground">
              <li className="flex items-center gap-1.5">
                <svg
                  className="flex-none w-4 h-4 stroke-current text-tk-faint [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="M10 2.2l2.3 4.9 5.3.7-3.9 3.7 1 5.3L10 14.2l-4.700 2.600 1-5.300L2.400 7.800l5.300-.700z"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
                <span>
                  <b className="font-semibold text-foreground">4.8</b> from
                  2,400 ratings
                </span>
              </li>
              <li className="flex items-center gap-1.5">Version 4.2</li>
              <li className="flex items-center gap-1.5">
                Needs iOS 17 or Android 13
              </li>
            </ul>
          </div>
          <div className="grid justify-items-center h-75 pt-9 overflow-hidden @min-[860px]/hero:h-115 @min-[860px]/hero:pt-16">
            <img
              className="max-w-none relative place-items-center w-52.5 aspect-[390/844] shadow-tk-ph bg-tk-ph-bg bg-none h-auto object-cover object-[left_top] rounded-[calc(var(--radius)*3)] [border-top:1px_solid_var(--tk-ph-line)] [border-right:1px_solid_var(--tk-ph-line)] [border-bottom:1px_solid_var(--tk-ph-line)] [border-left:1px_solid_var(--tk-ph-line)] @min-[860px]/hero:w-62.5 @min-[860px]/hero:rounded-[calc(var(--radius)*3.4)]"
              src="https://tailkits.com/ui/v2/shots/p06-fitness.webp"
              alt="Demo screen: a fitness app"
              width="780"
              height="1688"
              decoding="async"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
