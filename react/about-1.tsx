export default function About1() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g0:#efece4] [--g1:#c8b8a0] [--g2:#90b0a0] dark:[--g0:#201d17] dark:[--g1:#5c4c2c] dark:[--g2:#1e4c3c] @min-[860px]/hero:dark:[--g0:#201d17] @min-[860px]/hero:dark:[--g1:#5c4c2c] @min-[860px]/hero:dark:[--g2:#1e4c3c] antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="grid gap-9 @min-[860px]/hero:gap-18 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_minmax(0px,1fr)] @min-[860px]/hero:items-center">
          <div>
            <div className="grid gap-4 justify-items-start @min-[860px]/hero:gap-5">
              <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
                <svg
                  className="w-3.5 h-3.5 opacity-70 flex-none stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <circle cx="10" cy="10" r="7.500" />
                  <path d="M12.800 7.200 11.300 11.300 7.200 12.800 8.700 8.700z" />
                </svg>
                About us
              </span>
              <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
                We make the first page of every new company
              </h2>
              <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
                Saaslandings began in 2019 as a folder of sections two friends
                kept reusing. Today 41,000 teams use it to put a product in
                front of people.
              </p>
            </div>
            <div className="grid gap-3.5 max-w-[34em] mt-5">
              <p className="text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
                John was building landing pages for clients and drawing the same
                hero every month. Emily was writing the code behind them. One
                weekend they put the parts in one place, gave it a name and
                shared the link.
              </p>
              <p className="text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
                We are still small on purpose: twenty-two people, no sales team,
                one product. Every section is drawn, built and tested by the
                people who answer your emails.
              </p>
            </div>
            <p className="mt-7 flex items-center gap-3 text-sm/5 text-muted-foreground">
              <span className="inline-flex flex-none" aria-hidden="true">
                <img
                  className="max-w-full flex-none w-10 h-10 object-cover bg-tk-av-1 shadow-[0_0_0_2px_var(--background)] rounded-full"
                  src="https://tailkits.com/ui/v2/shots/av-john-anderson.webp"
                  alt=""
                  width="240"
                  height="240"
                  decoding="async"
                />
                <img
                  className="max-w-full flex-none w-10 h-10 object-cover bg-tk-av-1 shadow-[0_0_0_2px_var(--background)] -ml-2 rounded-full"
                  src="https://tailkits.com/ui/v2/shots/av-emily-thompson.webp"
                  alt=""
                  width="240"
                  height="240"
                  decoding="async"
                />
              </span>
              <span>
                <b className="block font-semibold text-foreground">
                  John Anderson and Emily Thompson
                </b>
                Founders
              </span>
            </p>
          </div>
          <div className="relative">
            <div
              className="relative block min-w-0 overflow-hidden aspect-[4/3] rounded-[calc(var(--radius)*1.8)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(90%_80%_at_50%_114%,var(--g1)_0%,transparent_70%),radial-gradient(60%_70%_at_100%_0%,var(--g2)_0%,transparent_70%)] @min-[860px]/hero:aspect-[4/5] @min-[860px]/hero:rounded-[calc(var(--radius)*2.4)]"
              role="img"
              aria-label="Photo placeholder: The team at the long table in the Lisbon studio"
            />
            <p className="absolute left-3 bottom-3 grid gap-0.5 bg-card shadow-tk-float text-sm/5 text-muted-foreground py-3 px-4 rounded-[calc(var(--radius)*1.4)] @min-[860px]/hero:left-5 @min-[860px]/hero:bottom-5">
              <b className="font-semibold text-foreground">
                Lisbon, since 2019
              </b>
              <span>22 people in 9 countries</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
