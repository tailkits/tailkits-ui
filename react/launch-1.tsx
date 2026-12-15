export default function Launch1() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g1:#c87da4] [--g2:#c98f88] dark:[--g1:#612946] dark:[--g2:#5f312b] @min-[860px]/hero:dark:[--g1:#612946] @min-[860px]/hero:dark:[--g2:#5f312b] antialiased">
      <section className="relative pt-12 px-5 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))]">
        <div
          className="absolute -z-1 opacity-80 inset-0 [background:radial-gradient(100%_30%_at_8%_0%,var(--g1)_0%,transparent_72%),radial-gradient(100%_30%_at_92%_0%,var(--g2)_0%,transparent_72%)] @min-[860px]/hero:[background:radial-gradient(56%_50%_at_16%_-4%,var(--g1)_0%,transparent_72%),radial-gradient(56%_50%_at_84%_-4%,var(--g2)_0%,transparent_72%)]"
          aria-hidden="true"
        />
        <div className="grid gap-4 justify-items-center text-center @min-[860px]/hero:gap-5">
          <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
            <span
              className="flex-none w-2 h-2 bg-foreground shadow-[0_0_0_3px_color-mix(in_srgb,var(--foreground)_16%,transparent)] rounded-full"
              aria-hidden="true"
            />
            Live today: Saaslandings 2.0
          </span>
          <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-none text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[48px] @min-[860px]/hero:leading-[1.08]">
            We just launched.
            <br />
            Come build your page with us.
          </h2>
          <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
            After eight months of private beta, Saaslandings is open to
            everyone. Launch-day pricing ends Sunday at midnight.
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-2 justify-center">
            <a
              className="text-secondary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              <svg
                className="w-4 h-4 flex-none stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                aria-hidden="true"
                viewBox="0 0 20 20"
              >
                <path d="M3 4h11v12.500H5a2 2 0 0 1-2-2zM14 8h3v6.500a2 2 0 0 1-2 2" />
                <path d="M6 7.500h5M6 10.500h5M6 13.500h3" />
              </svg>
              Read the launch post
            </a>
            <a
              className="text-primary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              Start building
              <span className="font-normal opacity-62">30% off</span>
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
        <div className="w-[min(1024px,100%)] h-55 mt-10 mx-auto overflow-hidden shadow-tk-ph rounded-t-[calc(var(--radius)*1.4)] rounded-b-none @min-[860px]/hero:h-115 @min-[860px]/hero:mt-16 @min-[860px]/hero:rounded-tl-[calc(var(--radius)*1.8)] @min-[860px]/hero:rounded-tr-[calc(var(--radius)*1.8)]">
          <img
            className="max-w-none relative place-items-center w-[210%] aspect-[16/10] shadow-none bg-tk-ph-bg bg-none h-auto object-cover object-[left_top] rounded-t-[calc(var(--radius)*1.4)] rounded-b-none [border-top:1px_solid_var(--tk-ph-line)] [border-right:1px_solid_var(--tk-ph-line)] [border-left:1px_solid_var(--tk-ph-line)] @min-[860px]/hero:w-full @min-[860px]/hero:rounded-tl-[calc(var(--radius)*1.8)] @min-[860px]/hero:rounded-tr-[calc(var(--radius)*1.8)]"
            src="https://tailkits.com/ui/v2/shots/04-campaign.webp"
            alt="Demo screen: an email campaign report"
            width="1920"
            height="1200"
            decoding="async"
          />
        </div>
      </section>
    </div>
  );
}
