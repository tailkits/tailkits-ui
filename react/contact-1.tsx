export default function Contact1() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g1:#f09868] [--g2:#68b0d8] dark:[--g1:#703410] dark:[--g2:#12486c] @min-[860px]/hero:dark:[--g1:#703410] @min-[860px]/hero:dark:[--g2:#12486c] antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div
          className="absolute -z-1 inset-0 [background:radial-gradient(90%_30%_at_100%_64%,var(--g1)_0%,transparent_72%),radial-gradient(90%_26%_at_10%_100%,var(--g2)_0%,transparent_72%)] @min-[860px]/hero:[background:radial-gradient(34%_70%_at_96%_24%,var(--g1)_0%,transparent_70%),radial-gradient(36%_70%_at_62%_112%,var(--g2)_0%,transparent_72%)]"
          aria-hidden="true"
        />
        <div className="grid gap-8 @min-[860px]/hero:gap-18 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_minmax(0px,1fr)] @min-[860px]/hero:items-center">
          <div className="grid gap-7 justify-items-start content-start min-w-0 @min-[860px]/hero:gap-8">
            <div className="grid gap-4 justify-items-start @min-[860px]/hero:gap-5">
              <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
                Contact
              </span>
              <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
                Connect with us for personalized assistance
              </h2>
              <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
                Reach out to our dedicated team to discuss your specific needs,
                explore collaboration opportunities, or simply ask any questions
                you may have.
              </p>
            </div>
          </div>
          <form className="grid gap-4 content-start min-w-0 bg-card shadow-tk-float p-5 rounded-[calc(var(--radius)*1.8)] @min-[860px]/hero:p-7 @min-[860px]/hero:rounded-[calc(var(--radius)*2.2)]">
            <div className="grid gap-4 @min-[860px]/hero:gap-x-3 @min-[860px]/hero:grid-cols-[repeat(auto-fit,minmax(min(100%,168px),1fr))]">
              <div className="grid gap-1.5 min-w-0">
                <label
                  className="text-sm/5 font-medium text-foreground"
                  htmlFor="k1-first"
                >
                  First name
                </label>
                <input
                  className="[outline:0px] block w-full min-w-0 bg-background shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] not-italic font-medium text-sm/5 font-sans text-foreground py-2.5 px-3 rounded-(--radius) [appearance:none] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] focus:shadow-[inset_0_0_0_1.5px_var(--foreground)] placeholder:text-tk-faint placeholder:opacity-100"
                  id="k1-first"
                  type="text"
                  placeholder="Enter your first name"
                  autoComplete="given-name"
                />
              </div>
              <div className="grid gap-1.5 min-w-0">
                <label
                  className="text-sm/5 font-medium text-foreground"
                  htmlFor="k1-last"
                >
                  Last name
                </label>
                <input
                  className="[outline:0px] block w-full min-w-0 bg-background shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] not-italic font-medium text-sm/5 font-sans text-foreground py-2.5 px-3 rounded-(--radius) [appearance:none] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] focus:shadow-[inset_0_0_0_1.5px_var(--foreground)] placeholder:text-tk-faint placeholder:opacity-100"
                  id="k1-last"
                  type="text"
                  placeholder="Enter your last name"
                  autoComplete="family-name"
                />
              </div>
            </div>
            <div className="grid gap-1.5 min-w-0">
              <label
                className="text-sm/5 font-medium text-foreground"
                htmlFor="k1-email"
              >
                Work email
              </label>
              <input
                className="[outline:0px] block w-full min-w-0 bg-background shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] not-italic font-medium text-sm/5 font-sans text-foreground py-2.5 px-3 rounded-(--radius) [appearance:none] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] focus:shadow-[inset_0_0_0_1.5px_var(--foreground)] placeholder:text-tk-faint placeholder:opacity-100"
                id="k1-email"
                type="email"
                placeholder="Enter your work email"
                autoComplete="email"
              />
            </div>
            <div className="grid gap-1.5 min-w-0">
              <label
                className="text-sm/5 font-medium text-foreground"
                htmlFor="k1-msg"
              >
                Message
              </label>
              <textarea
                className="[outline:0px] block w-full min-w-0 bg-background shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] not-italic font-medium text-sm/5 font-sans text-foreground min-h-[80px] py-2.5 px-3 rounded-(--radius) [appearance:none] [resize:vertical] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] focus:shadow-[inset_0_0_0_1.5px_var(--foreground)] placeholder:text-tk-faint placeholder:opacity-100"
                id="k1-msg"
                rows={3}
                placeholder="Enter your message"
              />
            </div>
            <button
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer text-primary-foreground justify-self-end not-italic py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              type="submit"
            >
              Submit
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
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
