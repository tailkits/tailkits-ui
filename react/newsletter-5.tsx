export default function Newsletter5() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
          Get full access
        </span>
        <div className="mt-8 grid gap-7 pt-7 [border-top:1px_solid_var(--foreground)] @min-[860px]/hero:mt-12 @min-[860px]/hero:gap-16 @min-[860px]/hero:pt-10 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_auto] @min-[860px]/hero:items-end">
          <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[48px] @min-[860px]/hero:leading-[1.08] @min-[860px]/hero:max-w-[11em]">
            Stay ahead of the competition
          </h2>
          <form className="flex gap-2 w-full max-w-[420px] flex-col @min-[860px]/hero:w-110 @min-[860px]/hero:max-w-full @min-[860px]/hero:flex-row">
            <label
              className="flex-auto min-w-0 flex items-center gap-2 bg-card shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] text-tk-faint cursor-text py-2.5 px-3 rounded-(--radius) focus-within:shadow-[inset_0_0_0_1.5px_var(--foreground)]"
              htmlFor="email-nl5"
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
                Email address
              </span>
              <input
                className="[outline:0px] flex-auto w-full min-w-0 bg-none text-sm/5 font-medium text-foreground not-italic focus-visible:outline-offset-[2px] placeholder:text-tk-faint placeholder:opacity-100"
                id="email-nl5"
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
              />
            </label>
            <button
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer text-primary-foreground not-italic py-2.5 px-4 rounded-(--radius) @min-[860px]/hero:flex-none focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              type="submit"
            >
              Get started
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
