export default function Features6() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div
          className="grid gap-7 mt-8 @min-[860px]/hero:gap-14 @min-[860px]/hero:mt-12 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_minmax(0px,1fr)] @min-[860px]/hero:items-center"
          style={{ alignItems: "start" }}
        >
          <div>
            <div className="grid gap-4 justify-items-start @min-[860px]/hero:gap-5">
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
                Five reasons teams stay with us.
              </h2>
              <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
                None of them is a feature you will see in a demo. All of them
                show up in month three.
              </p>
            </div>
          </div>
          <div>
            <article className="grid gap-y-2 gap-x-3.5 content-start justify-items-start min-w-0 grid-cols-[auto_1fr] py-4.5 [border-top:1px_solid_var(--border)]">
              <span className="grid place-items-center w-9 h-9 bg-card shadow-[inset_0_0_0_1px_var(--border)] text-foreground row-span-3 rounded-(--radius)">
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
                  <path d="M9 2 3.5 9H8l-1 5 5.5-7H8z" />
                </svg>
              </span>
              <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
                Fast on a slow connection
              </h3>
              <p className="text-[14px] leading-[1.55] text-muted-foreground">
                Pages open in under a second on a train, not only in the office.
              </p>
            </article>
            <article className="grid gap-y-2 gap-x-3.5 content-start justify-items-start min-w-0 grid-cols-[auto_1fr] py-4.5 [border-top:1px_solid_var(--border)]">
              <span className="grid place-items-center w-9 h-9 bg-card shadow-[inset_0_0_0_1px_var(--border)] text-foreground row-span-3 rounded-(--radius)">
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
                  <path d="M4 7.5h8v6H4zM5.5 7.5V5.5a2.5 2.5 0 0 1 5 0v2" />
                </svg>
              </span>
              <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
                Private by default
              </h3>
              <p className="text-[14px] leading-[1.55] text-muted-foreground">
                Your data stays in your region and is never used for training.
              </p>
            </article>
            <article className="grid gap-y-2 gap-x-3.5 content-start justify-items-start min-w-0 grid-cols-[auto_1fr] py-4.5 [border-top:1px_solid_var(--border)]">
              <span className="grid place-items-center w-9 h-9 bg-card shadow-[inset_0_0_0_1px_var(--border)] text-foreground row-span-3 rounded-(--radius)">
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
                  <path d="M6 7.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5zM2 13c0-2.2 1.8-3.5 4-3.5s4 1.3 4 3.5M10.5 7.2a2 2 0 1 0 0-4M11.6 9.6c1.5.3 2.4 1.4 2.4 3.4" />
                </svg>
              </span>
              <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
                A person when you need one
              </h3>
              <p className="text-[14px] leading-[1.55] text-muted-foreground">
                Chat with someone who knows the product, around the clock.
              </p>
            </article>
            <article className="grid gap-y-2 gap-x-3.5 content-start justify-items-start min-w-0 grid-cols-[auto_1fr] py-4.5 [border-top:1px_solid_var(--border)]">
              <span className="grid place-items-center w-9 h-9 bg-card shadow-[inset_0_0_0_1px_var(--border)] text-foreground row-span-3 rounded-(--radius)">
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
                  <path d="M14 2 7 9M14 2 9.5 14 7 9 2 6.5z" />
                </svg>
              </span>
              <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
                Migration in a day
              </h3>
              <p className="text-[14px] leading-[1.55] text-muted-foreground">
                Bring the last five years across with a single import.
              </p>
            </article>
            <article className="grid gap-y-2 gap-x-3.5 content-start justify-items-start min-w-0 grid-cols-[auto_1fr] py-4.5 [border-top:1px_solid_var(--border)] [border-bottom:1px_solid_var(--border)]">
              <span className="grid place-items-center w-9 h-9 bg-card shadow-[inset_0_0_0_1px_var(--border)] text-foreground row-span-3 rounded-(--radius)">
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
                  <path d="M4 2.5h5.5l3 3v8H4zM9.5 2.5v3h3M6 8.5h4.5M6 11h4.5" />
                </svg>
              </span>
              <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
                Reports on a schedule
              </h3>
              <p className="text-[14px] leading-[1.55] text-muted-foreground">
                Monday numbers arrive on Monday, in the inbox of whoever needs
                them.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
