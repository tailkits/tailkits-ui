export default function CallToAction9() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--field:#c8d2a0] [--field-hi:#dde4bf] [--field-lo:#b3c084] dark:[--field:#39431f] dark:[--field-hi:#4a5628] dark:[--field-lo:#2b3417] @min-[860px]/hero:dark:[--field:#39431f] @min-[860px]/hero:dark:[--field-hi:#4a5628] @min-[860px]/hero:dark:[--field-lo:#2b3417] antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="[background:radial-gradient(40%_50%_at_14%_16%,var(--field-hi)_0%,transparent_70%),radial-gradient(36%_44%_at_88%_22%,var(--field-hi)_0%,transparent_70%),radial-gradient(44%_50%_at_70%_92%,var(--field-lo)_0%,transparent_72%),var(--field)] relative overflow-hidden grid rounded-[calc(var(--radius)*2.2)] @min-[860px]/hero:grid-cols-[minmax(0px,5fr)_minmax(0px,6fr)] @min-[860px]/hero:rounded-[calc(var(--radius)*3.2)]">
          <div className="grid gap-6 justify-items-start pt-7 px-5 @min-[860px]/hero:gap-7 @min-[860px]/hero:self-end @min-[860px]/hero:p-16">
            <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[48px] @min-[860px]/hero:leading-[1.08]">
              Experience innovation like never before
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <a
                className="text-primary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                href="#"
              >
                Try free
                <span className="font-normal text-primary-foreground/62">
                  14 days
                </span>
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
          <div className="h-62.5 pt-8 pl-5 overflow-hidden @min-[860px]/hero:h-115 @min-[860px]/hero:pt-18 @min-[860px]/hero:pl-0">
            <img
              className="max-w-none relative place-items-center w-[200%] aspect-[16/10] shadow-none bg-tk-ph-bg bg-none h-auto object-cover object-[left_top] rounded-tl-[calc(var(--radius)*1.2)] rounded-tr-none rounded-br-none rounded-bl-none [border-top:1px_solid_var(--tk-ph-line)] [border-left:1px_solid_var(--tk-ph-line)] @min-[860px]/hero:w-195 @min-[860px]/hero:rounded-tl-[calc(var(--radius)*1.6)]"
              src="https://tailkits.com/ui/v2/shots/22-calendar.webp"
              alt="Demo screen: a booking calendar"
              width="1920"
              height="1200"
              decoding="async"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
