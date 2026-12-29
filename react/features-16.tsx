export default function Features16() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--g0:#eef0e6] [--g1:#ffd2c4] [--g2:#cfe6cc] dark:[--g0:#1c2017] dark:[--g1:#6b2b1c] dark:[--g2:#23482a] @min-[860px]/hero:dark:[--g0:#1c2017] @min-[860px]/hero:dark:[--g1:#6b2b1c] @min-[860px]/hero:dark:[--g2:#23482a] antialiased">
      <section className="relative pt-12 px-5 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))]">
        <div className="grid gap-4 justify-items-center text-center @min-[860px]/hero:gap-5">
          <a
            className="text-secondary-foreground inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] py-1 px-2.5 rounded-full focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            Features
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
            Understand your listeners, episode by episode.
          </h2>
          <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
            The numbers a host needs, without a data team.
          </p>
        </div>
        <div className="mt-8 grid gap-4 @min-[860px]/hero:mt-12 @min-[860px]/hero:gap-8 @min-[860px]/hero:grid-cols-3">
          <article className="grid gap-2 content-start justify-items-start min-w-0">
            <span className="grid place-items-center w-9 h-9 bg-card shadow-[inset_0_0_0_1px_var(--border)] text-foreground rounded-(--radius)">
              <svg
                className="w-4.5 h-4.5"
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 8h1.5M5 5v6M8 3v10M11 5.5v5M13.5 8H14" />
              </svg>
            </span>
            <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              Listens per day
            </h3>
            <p className="text-[14px] leading-[1.55] text-muted-foreground">
              Every release shows as a peak, so you see which ones travelled.
            </p>
          </article>
          <article className="grid gap-2 content-start justify-items-start min-w-0 @min-[860px]/hero:pl-8 @min-[860px]/hero:[border-left:1px_solid_var(--border)]">
            <span className="grid place-items-center w-9 h-9 bg-card shadow-[inset_0_0_0_1px_var(--border)] text-foreground rounded-(--radius)">
              <svg
                className="w-4.5 h-4.5"
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2.5 13.5h11M4.5 11V7.5M8 11V4.5M11.5 11V6.5" />
              </svg>
            </span>
            <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              Where people stop
            </h3>
            <p className="text-[14px] leading-[1.55] text-muted-foreground">
              A retention curve for each episode, down to the minute.
            </p>
          </article>
          <article className="grid gap-2 content-start justify-items-start min-w-0 @min-[860px]/hero:pl-8 @min-[860px]/hero:[border-left:1px_solid_var(--border)]">
            <span className="grid place-items-center w-9 h-9 bg-card shadow-[inset_0_0_0_1px_var(--border)] text-foreground rounded-(--radius)">
              <svg
                className="w-4.5 h-4.5"
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8 13.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11zM2.5 8h11M8 2.5c1.8 1.6 2.5 3.4 2.5 5.5S9.8 11.9 8 13.5C6.2 11.9 5.5 10.1 5.5 8S6.2 4.1 8 2.5z" />
              </svg>
            </span>
            <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
              Which apps they use
            </h3>
            <p className="text-[14px] leading-[1.55] text-muted-foreground">
              Share by app, so you know where to ask for reviews.
            </p>
          </article>
        </div>
        <div className="relative overflow-hidden mt-8 h-50 pt-6 px-4 rounded-[calc(var(--radius)*1.8)] [background:radial-gradient(70%_90%_at_0%_0%,var(--g1)_0%,transparent_72%),radial-gradient(70%_90%_at_100%_100%,var(--g2)_0%,transparent_72%),var(--g0)] @min-[860px]/hero:mt-12 @min-[860px]/hero:h-85 @min-[860px]/hero:pt-12 @min-[860px]/hero:px-0 @min-[860px]/hero:rounded-[calc(var(--radius)*2.4)]">
          <img
            className="max-w-none relative place-items-center w-full aspect-[16/10] shadow-tk-ph bg-tk-ph-bg bg-none h-auto object-cover object-[left_top] rounded-t-[calc(var(--radius)*1.2)] rounded-b-none [border-top:1px_solid_var(--tk-ph-line)] [border-right:1px_solid_var(--tk-ph-line)] [border-left:1px_solid_var(--tk-ph-line)] @min-[860px]/hero:w-[78%] @min-[860px]/hero:mx-auto @min-[860px]/hero:rounded-tl-[calc(var(--radius)*1.6)] @min-[860px]/hero:rounded-tr-[calc(var(--radius)*1.6)]"
            src="https://tailkits.com/ui/v2/shots/28-podcast.webp"
            alt="Demo screen: podcast analytics"
            width="1920"
            height="1200"
            decoding="async"
          />
        </div>
      </section>
    </div>
  );
}
