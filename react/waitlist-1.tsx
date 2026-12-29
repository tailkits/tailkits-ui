export default function Waitlist1() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g1:#a68dcb] [--g2:#deb7d3] dark:[--g1:#402b5f] dark:[--g2:#5e2b50] @min-[860px]/hero:dark:[--g1:#402b5f] @min-[860px]/hero:dark:[--g2:#5e2b50] antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div
          className="absolute -z-1 inset-0 [background:radial-gradient(90%_34%_at_12%_0%,var(--g1)_0%,transparent_72%),radial-gradient(90%_34%_at_88%_0%,var(--g2)_0%,transparent_72%)] @min-[860px]/hero:[background:radial-gradient(52%_64%_at_20%_-6%,var(--g1)_0%,transparent_72%),radial-gradient(52%_64%_at_80%_-6%,var(--g2)_0%,transparent_72%)]"
          aria-hidden="true"
        />
        <div className="grid gap-4 justify-items-center text-center @min-[860px]/hero:gap-5">
          <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
            <svg
              className="w-3.5 h-3.5 opacity-70 flex-none stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
              aria-hidden="true"
              viewBox="0 0 20 20"
            >
              <path d="M10 2.5l1.6 4.4 4.4 1.600-4.400 1.600L10 14.500l-1.600-4.400L4 8.500l4.400-1.600z" />
              <path d="M15.500 13.500v3M14 15h3" />
            </svg>
            Private beta
          </span>
          <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[48px] @min-[860px]/hero:leading-[1.08]">
            Be the first to build with Saaslandings
          </h2>
          <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
            We are opening the doors in small batches. Join the waitlist and we
            will send your invite as soon as a seat frees up.
          </p>
        </div>
        <div className="grid gap-3 justify-items-center mt-7 @min-[860px]/hero:mt-9">
          <form
            className="flex gap-2 w-full max-w-none flex-col @min-[860px]/hero:w-110 @min-[860px]/hero:max-w-full @min-[860px]/hero:flex-row"
            action="#"
            method="post"
          >
            <label
              className="flex-auto min-w-0 flex items-center gap-2 bg-card shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] text-tk-faint cursor-text py-2.5 px-3 rounded-(--radius) focus-within:shadow-[inset_0_0_0_1.5px_var(--foreground)]"
              htmlFor="wl-email-1"
            >
              <svg
                className="flex-none w-4 h-4"
                aria-hidden="true"
                viewBox="0 0 16 16"
              >
                <path
                  d="M2.25 4.25h11.5v7.5H2.25zM2.5 4.75 8 8.9l5.5-4.15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="absolute w-[1px] h-[1px] overflow-hidden whitespace-nowrap [clip-path:inset(50%)]">
                Work email
              </span>
              <input
                className="[outline:0px] flex-auto w-full min-w-0 bg-none text-sm/5 font-medium text-foreground not-italic focus-visible:outline-offset-[2px] placeholder:text-tk-faint placeholder:opacity-100"
                id="wl-email-1"
                type="email"
                placeholder="you@company.com"
                autoComplete="email"
              />
            </label>
            <button
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer text-primary-foreground flex-none not-italic py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              type="submit"
            >
              Join the waitlist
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
            </button>
          </form>
          <p className="flex items-center gap-2 text-sm/5 text-tk-faint">
            No spam. One email when your seat is ready.
          </p>
        </div>
        <div style={{ display: "grid", justifyItems: "center" }}>
          <p className="mt-5 flex items-center gap-3 text-sm/5 font-medium text-muted-foreground @min-[860px]/hero:mt-7">
            <span className="inline-flex flex-none" aria-hidden="true">
              <img
                className="max-w-full w-6 h-6 object-cover bg-tk-av-1 shadow-[0_0_0_1.5px_var(--background)] rounded-full @min-[860px]/hero:w-8 @min-[860px]/hero:h-8"
                src="https://tailkits.com/ui/v2/shots/av-sven-dekker.webp"
                alt=""
                width="240"
                height="240"
                decoding="async"
              />
              <img
                className="max-w-full w-6 h-6 ml-[-3px] object-cover bg-tk-av-2 shadow-[0_0_0_1.5px_var(--background)] rounded-full @min-[860px]/hero:w-8 @min-[860px]/hero:h-8 @min-[860px]/hero:-ml-1"
                src="https://tailkits.com/ui/v2/shots/av-mira-okafor.webp"
                alt=""
                width="240"
                height="240"
                decoding="async"
              />
              <img
                className="max-w-full w-6 h-6 ml-[-3px] object-cover bg-tk-av-3 shadow-[0_0_0_1.5px_var(--background)] rounded-full @min-[860px]/hero:w-8 @min-[860px]/hero:h-8 @min-[860px]/hero:-ml-1"
                src="https://tailkits.com/ui/v2/shots/av-pilar-santos.webp"
                alt=""
                width="240"
                height="240"
                decoding="async"
              />
              <img
                className="max-w-full w-6 h-6 ml-[-3px] object-cover bg-tk-av-2 shadow-[0_0_0_1.5px_var(--background)] rounded-full @min-[860px]/hero:w-8 @min-[860px]/hero:h-8 @min-[860px]/hero:-ml-1"
                src="https://tailkits.com/ui/v2/shots/av-tomas-rey.webp"
                alt=""
                width="240"
                height="240"
                decoding="async"
              />
            </span>
            <span>
              <b className="font-semibold text-foreground">2,400+</b> makers
              already on the list
            </span>
          </p>
        </div>
      </section>
    </div>
  );
}
