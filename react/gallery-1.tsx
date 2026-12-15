export default function Gallery1() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g0:#eceee2] [--g1:#6898c0] [--g2:#c8d870] dark:[--g0:#1c1f17] dark:[--g1:#1e4468] dark:[--g2:#56601a] @min-[860px]/hero:dark:[--g0:#1c1f17] @min-[860px]/hero:dark:[--g1:#1e4468] @min-[860px]/hero:dark:[--g2:#56601a] antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="grid gap-4 justify-items-center text-center @min-[860px]/hero:gap-5">
          <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
            <svg
              className="w-3.5 h-3.5 opacity-70 flex-none stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
              aria-hidden="true"
              viewBox="0 0 20 20"
            >
              <rect x="2.500" y="3.500" width="15" height="13" rx="2" />
              <circle cx="7" cy="8" r="1.500" />
              <path d="M3 14.500l4.500-4 3.500 3 2.500-2 3.500 3" />
            </svg>
            Showcase
          </span>
          <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
            Made with Saaslandings
          </h2>
          <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
            Six of the pages customers launched this year. Each one started from
            the same sections you are looking at.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-y-5 gap-x-3 mt-8 list-none @min-[860px]/hero:grid-cols-3 @min-[860px]/hero:gap-y-8 @min-[860px]/hero:gap-x-6 @min-[860px]/hero:mt-12">
          <li>
            <figure className="grid gap-2.5 content-start min-w-0">
              <div
                className="relative block min-w-0 overflow-hidden aspect-[4/3] rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(80%_90%_at_0%_0%,var(--g1)_0%,transparent_70%),radial-gradient(80%_90%_at_100%_100%,var(--g2)_0%,transparent_70%)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)]"
                role="img"
                aria-label="Photo placeholder: Marlo"
              />
              <figcaption className="grid gap-0.5 text-sm/5 text-muted-foreground">
                <b className="font-semibold text-foreground">Marlo</b>
                <span>Revenue analytics</span>
              </figcaption>
            </figure>
          </li>
          <li>
            <figure className="grid gap-2.5 content-start min-w-0">
              <div
                className="relative block min-w-0 overflow-hidden aspect-[4/3] rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(90%_80%_at_50%_-10%,var(--g2)_0%,transparent_70%),radial-gradient(70%_80%_at_0%_110%,var(--g1)_0%,transparent_70%)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)]"
                role="img"
                aria-label="Photo placeholder: Slotwise"
              />
              <figcaption className="grid gap-0.5 text-sm/5 text-muted-foreground">
                <b className="font-semibold text-foreground">Slotwise</b>
                <span>Booking for studios</span>
              </figcaption>
            </figure>
          </li>
          <li>
            <figure className="grid gap-2.5 content-start min-w-0">
              <div
                className="relative block min-w-0 overflow-hidden aspect-[4/3] rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(70%_110%_at_104%_50%,var(--g1)_0%,transparent_70%),radial-gradient(70%_80%_at_0%_100%,var(--g2)_0%,transparent_70%)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)]"
                role="img"
                aria-label="Photo placeholder: Cartwheel"
              />
              <figcaption className="grid gap-0.5 text-sm/5 text-muted-foreground">
                <b className="font-semibold text-foreground">Cartwheel</b>
                <span>Online store</span>
              </figcaption>
            </figure>
          </li>
          <li>
            <figure className="grid gap-2.5 content-start min-w-0">
              <div
                className="relative block min-w-0 overflow-hidden aspect-[4/3] rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(90%_80%_at_50%_114%,var(--g1)_0%,transparent_70%),radial-gradient(60%_70%_at_100%_0%,var(--g2)_0%,transparent_70%)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)]"
                role="img"
                aria-label="Photo placeholder: Wavecast"
              />
              <figcaption className="grid gap-0.5 text-sm/5 text-muted-foreground">
                <b className="font-semibold text-foreground">Wavecast</b>
                <span>Podcast hosting</span>
              </figcaption>
            </figure>
          </li>
          <li>
            <figure className="grid gap-2.5 content-start min-w-0">
              <div
                className="relative block min-w-0 overflow-hidden aspect-[4/3] rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(80%_90%_at_100%_0%,var(--g1)_0%,transparent_70%),radial-gradient(80%_90%_at_0%_100%,var(--g2)_0%,transparent_70%)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)]"
                role="img"
                aria-label="Photo placeholder: Rosterly"
              />
              <figcaption className="grid gap-0.5 text-sm/5 text-muted-foreground">
                <b className="font-semibold text-foreground">Rosterly</b>
                <span>People directory</span>
              </figcaption>
            </figure>
          </li>
          <li>
            <figure className="grid gap-2.5 content-start min-w-0">
              <div
                className="relative block min-w-0 overflow-hidden aspect-[4/3] rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(70%_110%_at_-4%_50%,var(--g2)_0%,transparent_70%),radial-gradient(70%_80%_at_100%_0%,var(--g1)_0%,transparent_70%)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)]"
                role="img"
                aria-label="Photo placeholder: Carewell"
              />
              <figcaption className="grid gap-0.5 text-sm/5 text-muted-foreground">
                <b className="font-semibold text-foreground">Carewell</b>
                <span>Clinic schedule</span>
              </figcaption>
            </figure>
          </li>
        </ul>
        <div className="flex flex-wrap items-center justify-center gap-y-3 gap-x-4 mt-8 @min-[860px]/hero:mt-12">
          <a
            className="text-secondary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            See all 48 pages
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
      </section>
    </div>
  );
}
