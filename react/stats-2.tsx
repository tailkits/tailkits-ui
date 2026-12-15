export default function Stats2() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g1:#9bd3bd] [--g2:#8394c5] dark:[--g1:#2a604b] dark:[--g2:#2c395e] @min-[860px]/hero:dark:[--g1:#2a604b] @min-[860px]/hero:dark:[--g2:#2c395e] antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div
          className="absolute -z-1 inset-0 [background:radial-gradient(100%_30%_at_10%_104%,var(--g1)_0%,transparent_72%),radial-gradient(100%_30%_at_90%_104%,var(--g2)_0%,transparent_72%)] @min-[860px]/hero:[background:radial-gradient(60%_70%_at_24%_118%,var(--g1)_0%,transparent_72%),radial-gradient(60%_70%_at_76%_118%,var(--g2)_0%,transparent_72%)]"
          aria-hidden="true"
        />
        <div className="grid gap-4 justify-items-center text-center @min-[860px]/hero:gap-5">
          <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
            Details with numbers
          </span>
          <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
            SaaS design made easy
          </h2>
          <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
            Streamline your projects with our comprehensive collection of design
            resources and stay ahead in the competitive SaaS market
          </p>
        </div>
        <div className="mt-8 @min-[860px]/hero:mt-12">
          <dl className="grid gap-7 justify-items-center text-center @min-[860px]/hero:gap-0 @min-[860px]/hero:grid-cols-none @min-[860px]/hero:grid-flow-col @min-[860px]/hero:auto-cols-[minmax(0px,1fr)]">
            <div className="flex flex-col-reverse justify-end gap-2 min-w-0 w-full items-center @min-[860px]/hero:px-4">
              <dt className="text-sm/5 font-medium text-muted-foreground text-balance">
                Faster than others
              </dt>
              <dd className="font-heading font-normal text-[48px] leading-none tracking-[-0.03em] text-foreground whitespace-nowrap [font-variant-numeric:lining-nums_proportional-nums] @min-[860px]/hero:text-[60px]">
                6×
              </dd>
            </div>
            <div className="flex flex-col-reverse justify-end gap-2 min-w-0 w-full items-center relative pt-7 @min-[860px]/hero:pt-0 @min-[860px]/hero:px-4 before:content-[''] before:absolute before:top-0 before:left-[50%] before:w-16 before:h-[1px] before:-ml-8 before:bg-border @min-[860px]/hero:before:top-[50%] @min-[860px]/hero:before:left-0 @min-[860px]/hero:before:w-[1px] @min-[860px]/hero:before:h-16 @min-[860px]/hero:before:-mt-8 @min-[860px]/hero:before:mx-0 @min-[860px]/hero:before:mb-0">
              <dt className="text-sm/5 font-medium text-muted-foreground text-balance">
                Efficient compared to previous version
              </dt>
              <dd className="font-heading font-normal text-[48px] leading-none tracking-[-0.03em] text-foreground whitespace-nowrap [font-variant-numeric:lining-nums_proportional-nums] @min-[860px]/hero:text-[60px]">
                32%
              </dd>
            </div>
            <div className="flex flex-col-reverse justify-end gap-2 min-w-0 w-full items-center relative pt-7 @min-[860px]/hero:pt-0 @min-[860px]/hero:px-4 before:content-[''] before:absolute before:top-0 before:left-[50%] before:w-16 before:h-[1px] before:-ml-8 before:bg-border @min-[860px]/hero:before:top-[50%] @min-[860px]/hero:before:left-0 @min-[860px]/hero:before:w-[1px] @min-[860px]/hero:before:h-16 @min-[860px]/hero:before:-mt-8 @min-[860px]/hero:before:mx-0 @min-[860px]/hero:before:mb-0">
              <dt className="text-sm/5 font-medium text-muted-foreground text-balance">
                Customer happiness
              </dt>
              <dd className="font-heading font-normal text-[48px] leading-none tracking-[-0.03em] text-foreground whitespace-nowrap [font-variant-numeric:lining-nums_proportional-nums] @min-[860px]/hero:text-[60px]">
                100%
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
}
