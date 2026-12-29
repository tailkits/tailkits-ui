export default function HowItWorks3() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--g0:#f4f1d8] [--g1:#fff0b3] [--g2:#c8f0dc] dark:[--g0:#24220f] dark:[--g1:#5a4c10] dark:[--g2:#164a36] @min-[860px]/hero:dark:[--g0:#24220f] @min-[860px]/hero:dark:[--g1:#5a4c10] @min-[860px]/hero:dark:[--g2:#164a36] antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="grid gap-4 justify-items-center text-center @min-[860px]/hero:gap-5">
          <a
            className="text-secondary-foreground inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] py-1 px-2.5 rounded-full focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            How it works
            <svg
              className="w-3.5 h-3.5 opacity-60"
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
          <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[48px] @min-[860px]/hero:leading-[1.08]">
            Find out who comes back.
          </h2>
          <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
            Connect your events, choose what counts as a return visit and read
            the answer.
          </p>
        </div>
        <div
          style={{ display: "grid", justifyItems: "center", marginTop: "24px" }}
        >
          <div className="inline-flex max-w-full gap-1 bg-tk-tray shadow-[inset_0_0_0_1px_var(--border)] p-1 rounded-[calc(var(--radius)*1.4)]">
            <span
              className={
                "text-sm/5 font-medium text-muted-foreground whitespace-nowrap py-2 px-3 rounded-(--radius) [&.is-on]:text-foreground [&.is-on]:bg-card [&.is-on]:shadow-tk-float"
              }
            >
              Connect
            </span>
            <span
              className={
                "text-sm/5 font-medium text-muted-foreground whitespace-nowrap py-2 px-3 rounded-(--radius) [&.is-on]:text-foreground [&.is-on]:bg-card [&.is-on]:shadow-tk-float"
              }
            >
              Define
            </span>
            <span
              className={
                "is-on text-sm/5 font-medium text-muted-foreground whitespace-nowrap py-2 px-3 rounded-(--radius) [&.is-on]:text-foreground [&.is-on]:bg-card [&.is-on]:shadow-tk-float"
              }
            >
              Read
            </span>
          </div>
        </div>
        <p
          className="mt-4 mx-auto text-[14px] leading-[1.55] text-muted-foreground text-center"
          style={{ maxWidth: "34em" }}
        >
          Each row is a signup week. Read across to see how many people are
          still active one, four and eight weeks later.
        </p>
        <div className="relative overflow-hidden mt-8 p-3.5 rounded-[calc(var(--radius)*1.8)] [background:radial-gradient(70%_90%_at_0%_0%,var(--g1)_0%,transparent_72%),radial-gradient(70%_90%_at_100%_100%,var(--g2)_0%,transparent_72%),var(--g0)] @min-[860px]/hero:mt-12 @min-[860px]/hero:w-[min(880px,100%)] @min-[860px]/hero:mx-auto @min-[860px]/hero:p-11 @min-[860px]/hero:rounded-[calc(var(--radius)*2.4)]">
          <img
            className="max-w-none relative place-items-center w-full aspect-[16/10] shadow-none bg-tk-ph-bg bg-none h-auto object-cover object-[left_top] rounded-(--radius) [border-top:1px_solid_var(--tk-ph-line)] [border-right:1px_solid_var(--tk-ph-line)] [border-bottom:1px_solid_var(--tk-ph-line)] [border-left:1px_solid_var(--tk-ph-line)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.2)]"
            src="https://tailkits.com/ui/v2/shots/30-retention.webp"
            alt="Demo screen: retention cohorts"
            width="1920"
            height="1200"
            decoding="async"
          />
        </div>
      </section>
    </div>
  );
}
