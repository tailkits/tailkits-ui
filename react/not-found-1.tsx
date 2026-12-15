export default function NotFound1() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g1:#7ca5c1] [--g2:#b298d0] dark:[--g1:#2c495d] dark:[--g2:#432b5f] @min-[860px]/hero:dark:[--g1:#2c495d] @min-[860px]/hero:dark:[--g2:#432b5f] antialiased">
      <section className="relative pt-18 px-5 pb-20 @min-[860px]/hero:pt-28 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-32">
        <div
          className="absolute -z-1 opacity-80 inset-0 [background:radial-gradient(100%_34%_at_10%_0%,var(--g1)_0%,transparent_72%),radial-gradient(100%_34%_at_90%_0%,var(--g2)_0%,transparent_72%)] @min-[860px]/hero:[background:radial-gradient(52%_56%_at_20%_-6%,var(--g1)_0%,transparent_72%),radial-gradient(52%_56%_at_80%_-6%,var(--g2)_0%,transparent_72%)]"
          aria-hidden="true"
        />
        <p
          className="mb-5 font-heading font-normal tracking-[-0.04em] text-foreground block text-center text-[112px] leading-[0.9] [font-variant-numeric:lining-nums] @min-[860px]/hero:mb-7 @min-[860px]/hero:text-[176px]"
          aria-hidden="true"
        >
          404
        </p>
        <div className="grid gap-4 justify-items-center text-center @min-[860px]/hero:gap-5">
          <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
            <svg
              className="w-3.5 h-3.5 opacity-70 flex-none stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
              aria-hidden="true"
              viewBox="0 0 20 20"
            >
              <circle cx="10" cy="10" r="7.500" />
              <path d="M12.800 7.200 11.300 11.300 7.200 12.800 8.700 8.700z" />
            </svg>
            Page not found
          </span>
          <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
            This page has moved, or never existed
          </h2>
          <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
            The link you followed is out of date, or the address has a typo.
            Either way, nothing lives here.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 mt-7 justify-center @min-[860px]/hero:mt-9">
          <a
            className="text-primary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            Back to home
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
          <a
            className="text-secondary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            See the docs
          </a>
        </div>
        <p className="mt-7 text-sm/5 text-tk-faint text-center">
          Did a link on our site send you here?{" "}
          <a
            className="text-foreground underline font-semibold underline-offset-[3px] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            Tell us
          </a>{" "}
          and we fix it.
        </p>
      </section>
    </div>
  );
}
