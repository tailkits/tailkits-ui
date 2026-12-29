export default function HowItWorks11() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--field:#ffb9a8] [--field-hi:#ffd4c8] [--field-lo:#f7a08c] dark:[--field:#6a2616] dark:[--field-hi:#8a3520] dark:[--field-lo:#4a180c] @min-[860px]/hero:dark:[--field:#6a2616] @min-[860px]/hero:dark:[--field-hi:#8a3520] @min-[860px]/hero:dark:[--field-lo:#4a180c] antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="grid gap-4 justify-items-start @min-[860px]/hero:gap-5">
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
            From checkout to doorstep.
          </h2>
          <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
            Every order moves through the same three steps, so nothing waits on
            a shelf.
          </p>
        </div>
        <div className="grid gap-7 mt-8 @min-[860px]/hero:gap-14 @min-[860px]/hero:mt-12 @min-[860px]/hero:grid-cols-[minmax(0px,5fr)_minmax(0px,7fr)] @min-[860px]/hero:items-center">
          <div className="grid gap-1">
            <article
              className={
                "is-on group grid gap-y-1.5 gap-x-3.5 content-start min-w-0 grid-cols-[auto_1fr] py-3.5 px-4 rounded-[calc(var(--radius)*1.4)] [&.is-on]:bg-card [&.is-on]:shadow-tk-float"
              }
            >
              <span
                className="grid place-items-center w-7 h-7 not-italic font-semibold text-[13px] leading-none font-sans tabular-nums text-foreground bg-card shadow-[inset_0_0_0_1px_var(--border)] row-span-2 rounded-full group-[.is-on]:text-primary-foreground group-[.is-on]:bg-primary group-[.is-on]:shadow-none"
                aria-hidden="true"
              >
                1
              </span>
              <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-muted-foreground @min-[860px]/hero:text-[18px] group-[.is-on]:text-foreground">
                An order comes in
              </h3>
              <p className="text-[14px] leading-[1.55] text-muted-foreground">
                Paid orders appear at the top with what to pack.
              </p>
            </article>
            <article
              className={
                "group grid gap-y-1.5 gap-x-3.5 content-start min-w-0 grid-cols-[auto_1fr] py-3.5 px-4 rounded-[calc(var(--radius)*1.4)] [&.is-on]:bg-card [&.is-on]:shadow-tk-float"
              }
            >
              <span
                className="grid place-items-center w-7 h-7 not-italic font-semibold text-[13px] leading-none font-sans tabular-nums text-foreground bg-card shadow-[inset_0_0_0_1px_var(--border)] row-span-2 rounded-full group-[.is-on]:text-primary-foreground group-[.is-on]:bg-primary group-[.is-on]:shadow-none"
                aria-hidden="true"
              >
                2
              </span>
              <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-muted-foreground @min-[860px]/hero:text-[18px] group-[.is-on]:text-foreground">
                Pick, pack and ship
              </h3>
              <p className="text-[14px] leading-[1.55] text-muted-foreground">
                Print the label from the order and mark it shipped.
              </p>
            </article>
            <article
              className={
                "group grid gap-y-1.5 gap-x-3.5 content-start min-w-0 grid-cols-[auto_1fr] py-3.5 px-4 rounded-[calc(var(--radius)*1.4)] [&.is-on]:bg-card [&.is-on]:shadow-tk-float"
              }
            >
              <span
                className="grid place-items-center w-7 h-7 not-italic font-semibold text-[13px] leading-none font-sans tabular-nums text-foreground bg-card shadow-[inset_0_0_0_1px_var(--border)] row-span-2 rounded-full group-[.is-on]:text-primary-foreground group-[.is-on]:bg-primary group-[.is-on]:shadow-none"
                aria-hidden="true"
              >
                3
              </span>
              <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-muted-foreground @min-[860px]/hero:text-[18px] group-[.is-on]:text-foreground">
                Follow up by itself
              </h3>
              <p className="text-[14px] leading-[1.55] text-muted-foreground">
                Tracking goes to the customer, and a review request a week
                later.
              </p>
            </article>
          </div>
          <div className="relative overflow-hidden p-3.5 rounded-[calc(var(--radius)*1.8)] [background:radial-gradient(40%_50%_at_14%_16%,var(--field-hi)_0%,transparent_70%),radial-gradient(36%_44%_at_88%_22%,var(--field-hi)_0%,transparent_70%),radial-gradient(44%_50%_at_70%_92%,var(--field-lo)_0%,transparent_72%),var(--field)] @min-[860px]/hero:p-7 @min-[860px]/hero:rounded-[calc(var(--radius)*2.4)]">
            <img
              className="max-w-none relative place-items-center w-full aspect-[16/10] shadow-none bg-tk-ph-bg bg-none h-auto object-cover object-[left_top] rounded-(--radius) [border-top:1px_solid_var(--tk-ph-line)] [border-right:1px_solid_var(--tk-ph-line)] [border-bottom:1px_solid_var(--tk-ph-line)] [border-left:1px_solid_var(--tk-ph-line)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.2)]"
              src="https://tailkits.com/ui/v2/shots/12-orders.webp"
              alt="Demo screen: store orders"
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
