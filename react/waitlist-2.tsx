export default function Waitlist2() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="grid gap-9 @min-[860px]/hero:gap-18 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_minmax(0px,1fr)] @min-[860px]/hero:items-center">
          <div>
            <div className="grid gap-4 justify-items-start @min-[860px]/hero:gap-5">
              <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
                Waitlist open
              </span>
              <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
                Get early access before everyone else
              </h2>
              <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
                Saaslandings is in private beta. Tell us a little about you and
                we will invite teams in the order they joined.
              </p>
            </div>
            <ul className="grid gap-5 mt-7 list-none">
              <li className="grid grid-cols-[40px_minmax(0px,1fr)] gap-4">
                <span className="grid place-items-center flex-none w-10 h-10 bg-card shadow-[inset_0_0_0_1px_var(--border)] text-foreground rounded-[calc(var(--radius)*1.2)]">
                  <svg
                    className="flex-none w-5 h-5 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M11 2 4.500 11H9l-1 7 6.500-9H10z" />
                  </svg>
                </span>
                <div className="grid gap-1">
                  <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
                    Early access
                  </h3>
                  <p className="text-[14px] leading-[1.55] text-muted-foreground">
                    Use every feature weeks before the public launch.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[40px_minmax(0px,1fr)] gap-4">
                <span className="grid place-items-center flex-none w-10 h-10 bg-card shadow-[inset_0_0_0_1px_var(--border)] text-foreground rounded-[calc(var(--radius)*1.2)]">
                  <svg
                    className="flex-none w-5 h-5 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M3 3.500h6.500l7.500 7.500-6 6-8-8z" />
                    <path d="M6.700 7.200h.01" />
                  </svg>
                </span>
                <div className="grid gap-1">
                  <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
                    Founding price
                  </h3>
                  <p className="text-[14px] leading-[1.55] text-muted-foreground">
                    Lock in 40% off for as long as you stay.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[40px_minmax(0px,1fr)] gap-4">
                <span className="grid place-items-center flex-none w-10 h-10 bg-card shadow-[inset_0_0_0_1px_var(--border)] text-foreground rounded-[calc(var(--radius)*1.2)]">
                  <svg
                    className="flex-none w-5 h-5 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M3 4h10.500v7H8l-3 2.600V11H3z" />
                    <path d="M9.500 13.500H12l3 2.500v-2.500h2V7.500h-1.500" />
                  </svg>
                </span>
                <div className="grid gap-1">
                  <h3 className="font-sans text-balance tracking-[-0.01em] text-[16px] leading-[1.3] font-semibold text-foreground @min-[860px]/hero:text-[18px]">
                    A direct line
                  </h3>
                  <p className="text-[14px] leading-[1.55] text-muted-foreground">
                    Shape the roadmap in a private channel with the team.
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <div className="grid gap-4 content-start bg-card shadow-tk-float p-5 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:p-9 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]">
            <h3 className="font-heading text-balance tracking-[-0.015em] text-[24px] leading-[1.2] font-normal text-foreground">
              Reserve your seat
            </h3>
            <p className="-mt-2 text-sm/5 text-muted-foreground">
              Takes 20 seconds. We read every answer.
            </p>
            <form className="grid gap-3.5" action="#" method="post">
              <div className="grid gap-1.5 min-w-0">
                <label
                  className="text-sm/5 font-medium text-foreground"
                  htmlFor="wl2-name"
                >
                  Full name
                </label>
                <input
                  className="[outline:0px] block w-full min-w-0 bg-card shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] not-italic font-medium text-sm/5 font-sans text-foreground py-2.5 px-3 rounded-(--radius) [appearance:none] focus-visible:outline-offset-[2px] focus:shadow-[inset_0_0_0_1.5px_var(--foreground)] aria-[invalid=true]:shadow-[inset_0px_0px_0px_1.5px_rgb(179,64,31)] dark:aria-[invalid=true]:shadow-[inset_0px_0px_0px_1.5px_rgb(240,165,140)] placeholder:text-tk-faint placeholder:opacity-100"
                  id="wl2-name"
                  type="text"
                  placeholder="Jane Cooper"
                  autoComplete="name"
                />
              </div>
              <div className="grid gap-1.5 min-w-0">
                <label
                  className="text-sm/5 font-medium text-foreground"
                  htmlFor="wl2-email"
                >
                  Work email
                </label>
                <input
                  className="[outline:0px] block w-full min-w-0 bg-card shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] not-italic font-medium text-sm/5 font-sans text-foreground py-2.5 px-3 rounded-(--radius) [appearance:none] focus-visible:outline-offset-[2px] focus:shadow-[inset_0_0_0_1.5px_var(--foreground)] aria-[invalid=true]:shadow-[inset_0px_0px_0px_1.5px_rgb(179,64,31)] dark:aria-[invalid=true]:shadow-[inset_0px_0px_0px_1.5px_rgb(240,165,140)] placeholder:text-tk-faint placeholder:opacity-100"
                  id="wl2-email"
                  type="email"
                  placeholder="jane@company.com"
                  autoComplete="email"
                />
              </div>
              <div className="grid gap-1.5 min-w-0">
                <label
                  className="text-sm/5 font-medium text-foreground"
                  htmlFor="wl2-company"
                >
                  Company
                </label>
                <input
                  className="[outline:0px] block w-full min-w-0 bg-card shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] not-italic font-medium text-sm/5 font-sans text-foreground py-2.5 px-3 rounded-(--radius) [appearance:none] focus-visible:outline-offset-[2px] focus:shadow-[inset_0_0_0_1.5px_var(--foreground)] aria-[invalid=true]:shadow-[inset_0px_0px_0px_1.5px_rgb(179,64,31)] dark:aria-[invalid=true]:shadow-[inset_0px_0px_0px_1.5px_rgb(240,165,140)] placeholder:text-tk-faint placeholder:opacity-100"
                  id="wl2-company"
                  type="text"
                  placeholder="Acme Inc."
                  autoComplete="organization"
                />
              </div>
              <button
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer text-primary-foreground not-italic py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                type="submit"
                style={{ marginTop: "6px" }}
              >
                Request access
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
              <svg
                className="flex-none w-4 h-4 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                aria-hidden="true"
                viewBox="0 0 20 20"
              >
                <rect x="4.500" y="9" width="11" height="8" rx="2" />
                <path d="M7 9V6.500a3 3 0 0 1 6 0V9" />
              </svg>
              We never share your details. Unsubscribe in one click.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
