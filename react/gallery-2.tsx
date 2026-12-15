export default function Gallery2() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g0:#eeebee] [--g1:#8090d0] [--g2:#f09090] dark:[--g0:#1f1c20] dark:[--g1:#26347a] dark:[--g2:#742828] @min-[860px]/hero:dark:[--g0:#1f1c20] @min-[860px]/hero:dark:[--g1:#26347a] @min-[860px]/hero:dark:[--g2:#742828] antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="grid gap-5 @min-[860px]/hero:gap-8 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_auto] @min-[860px]/hero:items-end">
          <div className="grid gap-4 justify-items-start @min-[860px]/hero:gap-5">
            <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
              <svg
                className="w-3.5 h-3.5 opacity-70 flex-none stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                aria-hidden="true"
                viewBox="0 0 20 20"
              >
                <path d="M3 6.500h3l1.500-2h5l1.500 2h3v9.500H3z" />
                <circle cx="10" cy="11" r="3" />
              </svg>
              Life at Saaslandings
            </span>
            <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
              Inside the studio
            </h2>
            <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
              Twenty-two people, one long table and a wall of prints. A few
              pictures from an ordinary week.
            </p>
          </div>
          <a
            className="text-secondary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] justify-self-start py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            See open roles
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
        <ul className="columns-2 gap-x-3 mt-8 list-none @min-[860px]/hero:columns-4 @min-[860px]/hero:gap-x-4 @min-[860px]/hero:mt-12">
          <li className="[break-inside:avoid] mb-3 @min-[860px]/hero:mb-4">
            <div
              className="relative block min-w-0 overflow-hidden aspect-[3/4] rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(80%_90%_at_0%_0%,var(--g1)_0%,transparent_70%),radial-gradient(80%_90%_at_100%_100%,var(--g2)_0%,transparent_70%)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)]"
              role="img"
              aria-label="Photo placeholder: Monday stand-up"
            >
              <span className="inline-flex items-center gap-1 flex-none h-6 text-sm/5 font-medium whitespace-nowrap bg-card text-foreground shadow-[inset_0_0_0_1px_var(--border)] absolute left-2.5 bottom-2.5 max-w-[calc(100%_-_20px)] overflow-hidden py-0.5 px-2 rounded-full [text-overflow:ellipsis] @min-[860px]/hero:left-3 @min-[860px]/hero:bottom-3">
                Monday stand-up
              </span>
            </div>
          </li>
          <li className="[break-inside:avoid] mb-3 @min-[860px]/hero:mb-4">
            <div
              className="relative block min-w-0 overflow-hidden aspect-[4/3] rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(90%_80%_at_50%_114%,var(--g1)_0%,transparent_70%),radial-gradient(60%_70%_at_100%_0%,var(--g2)_0%,transparent_70%)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)]"
              role="img"
              aria-label="Photo placeholder: A picture from the studio"
            />
          </li>
          <li className="[break-inside:avoid] mb-3 @min-[860px]/hero:mb-4">
            <div
              className="relative block min-w-0 overflow-hidden aspect-[1/1] rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(90%_70%_at_100%_0%,var(--g2)_0%,transparent_70%),radial-gradient(80%_80%_at_0%_100%,var(--g1)_0%,transparent_70%)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)]"
              role="img"
              aria-label="Photo placeholder: The print corner"
            >
              <span className="inline-flex items-center gap-1 flex-none h-6 text-sm/5 font-medium whitespace-nowrap bg-card text-foreground shadow-[inset_0_0_0_1px_var(--border)] absolute left-2.5 bottom-2.5 max-w-[calc(100%_-_20px)] overflow-hidden py-0.5 px-2 rounded-full [text-overflow:ellipsis] @min-[860px]/hero:left-3 @min-[860px]/hero:bottom-3">
                The print corner
              </span>
            </div>
          </li>
          <li className="[break-inside:avoid] mb-3 @min-[860px]/hero:mb-4">
            <div
              className="relative block min-w-0 overflow-hidden aspect-[4/5] rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(90%_80%_at_50%_-10%,var(--g2)_0%,transparent_70%),radial-gradient(70%_80%_at_0%_110%,var(--g1)_0%,transparent_70%)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)]"
              role="img"
              aria-label="Photo placeholder: A picture from the studio"
            />
          </li>
          <li className="[break-inside:avoid] mb-3 @min-[860px]/hero:mb-4">
            <div
              className="relative block min-w-0 overflow-hidden aspect-[4/3] rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(80%_90%_at_100%_0%,var(--g1)_0%,transparent_70%),radial-gradient(80%_90%_at_0%_100%,var(--g2)_0%,transparent_70%)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)]"
              role="img"
              aria-label="Photo placeholder: Lunch on the roof"
            >
              <span className="inline-flex items-center gap-1 flex-none h-6 text-sm/5 font-medium whitespace-nowrap bg-card text-foreground shadow-[inset_0_0_0_1px_var(--border)] absolute left-2.5 bottom-2.5 max-w-[calc(100%_-_20px)] overflow-hidden py-0.5 px-2 rounded-full [text-overflow:ellipsis] @min-[860px]/hero:left-3 @min-[860px]/hero:bottom-3">
                Lunch on the roof
              </span>
            </div>
          </li>
          <li className="[break-inside:avoid] mb-3 @min-[860px]/hero:mb-4">
            <div
              className="relative block min-w-0 overflow-hidden aspect-[3/4] rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(80%_80%_at_50%_110%,var(--g2)_0%,transparent_70%),radial-gradient(60%_80%_at_20%_0%,var(--g1)_0%,transparent_70%)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)]"
              role="img"
              aria-label="Photo placeholder: A picture from the studio"
            />
          </li>
          <li className="[break-inside:avoid] mb-3 @min-[860px]/hero:mb-4">
            <div
              className="relative block min-w-0 overflow-hidden aspect-[1/1] rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(70%_110%_at_104%_50%,var(--g1)_0%,transparent_70%),radial-gradient(70%_80%_at_0%_100%,var(--g2)_0%,transparent_70%)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)]"
              role="img"
              aria-label="Photo placeholder: A picture from the studio"
            />
          </li>
          <li className="[break-inside:avoid] mb-3 @min-[860px]/hero:mb-4">
            <div
              className="relative block min-w-0 overflow-hidden aspect-[4/5] rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(70%_110%_at_-4%_50%,var(--g2)_0%,transparent_70%),radial-gradient(70%_80%_at_100%_0%,var(--g1)_0%,transparent_70%)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)]"
              role="img"
              aria-label="Photo placeholder: Friday demos"
            >
              <span className="inline-flex items-center gap-1 flex-none h-6 text-sm/5 font-medium whitespace-nowrap bg-card text-foreground shadow-[inset_0_0_0_1px_var(--border)] absolute left-2.5 bottom-2.5 max-w-[calc(100%_-_20px)] overflow-hidden py-0.5 px-2 rounded-full [text-overflow:ellipsis] @min-[860px]/hero:left-3 @min-[860px]/hero:bottom-3">
                Friday demos
              </span>
            </div>
          </li>
          <li className="[break-inside:avoid] mb-3 @min-[860px]/hero:mb-4">
            <div
              className="relative block min-w-0 overflow-hidden aspect-[4/3] rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(80%_90%_at_0%_0%,var(--g1)_0%,transparent_70%),radial-gradient(80%_90%_at_100%_100%,var(--g2)_0%,transparent_70%)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)]"
              role="img"
              aria-label="Photo placeholder: A picture from the studio"
            />
          </li>
          <li className="[break-inside:avoid] mb-3 @min-[860px]/hero:mb-4">
            <div
              className="relative block min-w-0 overflow-hidden aspect-[3/4] rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(90%_70%_at_100%_0%,var(--g2)_0%,transparent_70%),radial-gradient(80%_80%_at_0%_100%,var(--g1)_0%,transparent_70%)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)]"
              role="img"
              aria-label="Photo placeholder: Bikes by the door"
            >
              <span className="inline-flex items-center gap-1 flex-none h-6 text-sm/5 font-medium whitespace-nowrap bg-card text-foreground shadow-[inset_0_0_0_1px_var(--border)] absolute left-2.5 bottom-2.5 max-w-[calc(100%_-_20px)] overflow-hidden py-0.5 px-2 rounded-full [text-overflow:ellipsis] @min-[860px]/hero:left-3 @min-[860px]/hero:bottom-3">
                Bikes by the door
              </span>
            </div>
          </li>
          <li className="[break-inside:avoid] mb-3 @min-[860px]/hero:mb-4">
            <div
              className="relative block min-w-0 overflow-hidden aspect-[1/1] rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(90%_80%_at_50%_114%,var(--g1)_0%,transparent_70%),radial-gradient(60%_70%_at_100%_0%,var(--g2)_0%,transparent_70%)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)]"
              role="img"
              aria-label="Photo placeholder: A picture from the studio"
            />
          </li>
          <li className="[break-inside:avoid] mb-3 @min-[860px]/hero:mb-4">
            <div
              className="relative block min-w-0 overflow-hidden aspect-[4/3] rounded-[calc(var(--radius)*1.4)] [background-color:var(--g0,var(--mute))] bg-[image:radial-gradient(90%_80%_at_50%_-10%,var(--g2)_0%,transparent_70%),radial-gradient(70%_80%_at_0%_110%,var(--g1)_0%,transparent_70%)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)]"
              role="img"
              aria-label="Photo placeholder: The quiet room"
            >
              <span className="inline-flex items-center gap-1 flex-none h-6 text-sm/5 font-medium whitespace-nowrap bg-card text-foreground shadow-[inset_0_0_0_1px_var(--border)] absolute left-2.5 bottom-2.5 max-w-[calc(100%_-_20px)] overflow-hidden py-0.5 px-2 rounded-full [text-overflow:ellipsis] @min-[860px]/hero:left-3 @min-[860px]/hero:bottom-3">
                The quiet room
              </span>
            </div>
          </li>
        </ul>
      </section>
    </div>
  );
}
