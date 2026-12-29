export default function CallToAction2() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g0:#f1ebe2] [--g1:#f3c08f] [--g2:#d9a8dc] [--g3:#a8cdea] dark:[--g0:#1e1915] dark:[--g1:#6e4418] dark:[--g2:#5a2a5e] dark:[--g3:#1f4a6a] @min-[860px]/hero:dark:[--g0:#1e1915] @min-[860px]/hero:dark:[--g1:#6e4418] @min-[860px]/hero:dark:[--g2:#5a2a5e] @min-[860px]/hero:dark:[--g3:#1f4a6a] antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div
          className="absolute -z-1 inset-0 [background:radial-gradient(90%_50%_at_0%_10%,var(--g1)_0%,transparent_72%),radial-gradient(90%_50%_at_100%_30%,var(--g2)_0%,transparent_72%),radial-gradient(110%_50%_at_50%_110%,var(--g3)_0%,transparent_72%),var(--g0)] @min-[860px]/hero:[background:radial-gradient(46%_90%_at_4%_16%,var(--g1)_0%,transparent_70%),radial-gradient(46%_100%_at_98%_30%,var(--g2)_0%,transparent_70%),radial-gradient(60%_80%_at_46%_118%,var(--g3)_0%,transparent_72%),var(--g0)]"
          aria-hidden="true"
        />
        <div className="grid gap-7 justify-items-center min-w-0 text-center @min-[860px]/hero:gap-8">
          <div className="grid gap-4 justify-items-center text-center @min-[860px]/hero:gap-5">
            <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
              Get full access
            </span>
            <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
              Unleash the power of SaaS innovation: Ignite your success!
            </h2>
            <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
              Experience the next level of growth and innovation with our
              game-changing SaaS solutions.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 justify-center">
            <a
              className="text-primary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              <svg
                className="w-4 h-4 fill-current opacity-70"
                aria-hidden="true"
                viewBox="0 0 16 16"
              >
                <path d="M9.2 1.2 3 9.2h4.2l-1 5.6 6.4-8.2H8.4z" />
              </svg>
              Learn more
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
          </div>
        </div>
      </section>
    </div>
  );
}
