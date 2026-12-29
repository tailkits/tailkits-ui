export default function Testimonial7() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="grid gap-6 justify-items-start @min-[860px]/hero:gap-8">
          <a
            className="text-secondary-foreground inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] py-1 px-2.5 rounded-full focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            Customers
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
          <blockquote className="font-heading font-normal text-[22px] leading-[1.3] tracking-[-0.015em] text-foreground text-pretty max-w-[26em] pt-7 [border-top:1px_solid_var(--foreground)] @min-[860px]/hero:text-[30px] @min-[860px]/hero:leading-[1.25]">
            “Every section follows the same spacing, so a page built from ten of
            them still looks like one page.”
          </blockquote>
          <div className="flex flex-wrap items-center justify-between gap-4 w-full">
            <div className="flex items-center gap-3 text-left">
              <img
                className="max-w-full flex-none w-10 h-10 object-cover bg-tk-av-1 shadow-[0_0_0_1.5px_var(--card)] rounded-full"
                src="https://tailkits.com/ui/v2/shots/av-amelia-hart.webp"
                alt=""
                width="240"
                height="240"
                decoding="async"
              />
              <span>
                <b className="block text-sm/5 font-semibold text-foreground">
                  Amelia Hart
                </b>
                <span className="block text-sm/5 text-muted-foreground">
                  Product designer, Cohortly
                </span>
              </span>
            </div>
            <div className="flex gap-2">
              <span
                className="grid place-items-center w-10 h-10 bg-card shadow-[inset_0_0_0_1px_var(--border)] text-foreground rounded-full"
                role="img"
                aria-label="Previous"
              >
                <svg
                  className="w-4 h-4 [transform:rotate(180deg)]"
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
              </span>
              <span
                className="grid place-items-center w-10 h-10 bg-card shadow-[inset_0_0_0_1px_var(--border)] text-foreground rounded-full"
                role="img"
                aria-label="Next"
              >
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
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
