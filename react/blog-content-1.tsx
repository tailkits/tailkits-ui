export default function BlogContent1() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g1:#a68dcb] [--g2:#deb7d3] dark:[--g1:#402b5f] dark:[--g2:#5e2b50] @min-[860px]/hero:dark:[--g1:#402b5f] @min-[860px]/hero:dark:[--g2:#5e2b50] antialiased">
      <article>
        <header className="relative pt-9 @min-[860px]/hero:pt-14">
          <div className="px-5 @min-[860px]/hero:px-[max(6rem,calc(50%_-_34rem))]">
            <div>
              <h1 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[18em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[48px] @min-[860px]/hero:leading-[1.08]">
                Mobile-first design principles
              </h1>
              <p className="mt-4 max-w-[34em] text-[14px] leading-normal font-medium text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
                Start with the smallest screen and its hardest limits, then add
                room as the screen grows. These are the rules we follow on every
                landing page.
              </p>
              <div className="flex flex-wrap items-center justify-between gap-y-2 gap-x-4 mt-8 text-sm/5 font-medium text-muted-foreground @min-[860px]/hero:mt-9">
                <span className="inline-flex flex-wrap items-center gap-y-1 gap-x-2.5">
                  <a
                    className="focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                    href="#"
                    title="Written by John Doe"
                  >
                    by John Doe
                  </a>
                  <i
                    className="w-1 h-1 bg-tk-faint rounded-full"
                    aria-hidden="true"
                  />
                  <span>
                    Updated on{" "}
                    <time dateTime="2025-09-12">September 12, 2025</time>
                  </span>
                </span>
                <span className="inline-flex flex-wrap items-center gap-y-1 gap-x-2.5">
                  <i
                    className="w-1 h-1 bg-tk-faint rounded-full"
                    aria-hidden="true"
                  />
                  8 mins
                </span>
              </div>
            </div>
            <div className="h-[1px] mt-9 bg-border @min-[860px]/hero:mt-12" />
          </div>
        </header>
        <div className="pt-8 px-5 pb-10 @min-[860px]/hero:pt-12 @min-[860px]/hero:px-[max(6rem,calc(50%_-_34rem))] @min-[860px]/hero:pb-14">
          <div className="grid gap-8 @min-[860px]/hero:gap-16 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_30%] @min-[860px]/hero:items-start">
            <div className="grid gap-5 min-w-0 text-[16px] leading-[1.65] text-foreground">
              <details className="min-w-0 shadow-[inset_0_0_0_1px_var(--border)] w-[min(384px,100%)] p-4 rounded-[calc(var(--radius)*1.6)] [background-color:var(--mute)] @min-[860px]/hero:p-6">
                <summary className="text-base/6 font-semibold text-foreground cursor-pointer select-none @min-[860px]/hero:text-[18px] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]">
                  Contents
                </summary>
                <nav className="mt-3" aria-label="Contents">
                  <ul className="grid gap-2 list-none text-sm/5 font-medium text-muted-foreground @min-[860px]/hero:text-base/6">
                    <li>
                      <a
                        className="focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                        href="#j1-s1"
                      >
                        Start with content
                      </a>
                    </li>
                    <li>
                      <a
                        className="focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                        href="#j1-s2"
                      >
                        Set type and spacing once
                      </a>
                      <ul className="grid gap-1.5 list-none mt-1.5 ml-4 text-sm/5 font-normal text-muted-foreground">
                        <li>
                          <a
                            className="focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                            href="#j1-s2"
                          >
                            A scale that grows
                          </a>
                        </li>
                        <li>
                          <a
                            className="focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                            href="#j1-s2"
                          >
                            Touch targets
                          </a>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <a
                        className="focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                        href="#j1-s3"
                      >
                        Add breakpoints last
                      </a>
                    </li>
                    <li>
                      <a
                        className="focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:text-foreground"
                        href="#j1-faq"
                      >
                        FAQ
                      </a>
                    </li>
                  </ul>
                </nav>
              </details>
              <p className="min-w-0 text-pretty">
                Most pages are still designed wide and squeezed narrow
                afterwards. Going the other way is slower for the first hour and
                faster for every hour after it.
              </p>
              <figure
                className="min-w-0 h-52 rounded-[calc(var(--radius)*1.2)] [background:radial-gradient(70%_90%_at_0%_0%,var(--g1)_0%,transparent_72%),radial-gradient(70%_90%_at_100%_100%,var(--g2)_0%,transparent_72%),var(--mute)] @min-[860px]/hero:h-80 @min-[860px]/hero:rounded-[calc(var(--radius)*1.4)]"
                role="img"
                aria-label="Placeholder for the article image"
              />
              <h2
                className="font-heading mt-5 text-balance tracking-[-0.015em] text-[24px] leading-[1.2] font-normal min-w-0 text-foreground [scroll-margin-top:24px] @min-[860px]/hero:mt-7 @min-[860px]/hero:text-[30px]"
                id="j1-s1"
              >
                Start with content
              </h2>
              <p className="min-w-0 text-pretty">
                On a phone there is one column, so the order of the page is the
                order of the argument. Write the page as a list before you draw
                anything: what the visitor reads first, second and last.
              </p>
              <ul className="min-w-0 grid gap-2 pl-5 [list-style:disc]">
                <li>One idea per screen height.</li>
                <li>The main button within the first two screens.</li>
                <li>Nothing that only works on hover.</li>
              </ul>
              <h2
                className="font-heading mt-5 text-balance tracking-[-0.015em] text-[24px] leading-[1.2] font-normal min-w-0 text-foreground [scroll-margin-top:24px] @min-[860px]/hero:mt-7 @min-[860px]/hero:text-[30px]"
                id="j1-s2"
              >
                Set type and spacing once
              </h2>
              <p className="min-w-0 text-pretty">
                Pick the sizes for the phone and let them grow at one
                breakpoint, not five. Text that is 14px on a phone and 16px on a
                desktop needs no further rules.
              </p>
              <h2
                className="font-heading mt-5 text-balance tracking-[-0.015em] text-[24px] leading-[1.2] font-normal min-w-0 text-foreground [scroll-margin-top:24px] @min-[860px]/hero:mt-7 @min-[860px]/hero:text-[30px]"
                id="j1-s3"
              >
                Add breakpoints last
              </h2>
              <p className="min-w-0 text-pretty">
                Widen the window until a line gets too long, and put the
                breakpoint there. For most landing pages one is enough.
              </p>
              <h2
                className="font-heading mt-5 text-balance tracking-[-0.015em] text-[24px] leading-[1.2] font-normal min-w-0 text-foreground [scroll-margin-top:24px] @min-[860px]/hero:mt-7 @min-[860px]/hero:text-[30px]"
                id="j1-faq"
              >
                FAQ
              </h2>
              <h3 className="font-heading mt-1 text-balance tracking-[-0.01em] text-[20px] leading-[1.25] font-normal min-w-0 text-foreground @min-[860px]/hero:text-[24px]">
                Does mobile-first mean mobile-only?
              </h3>
              <p className="min-w-0 text-pretty">
                No. It means the narrow layout is the default and wider layouts
                are additions, so nothing breaks when a screen is smaller than
                you expected.
              </p>
              <h3 className="font-heading mt-1 text-balance tracking-[-0.01em] text-[20px] leading-[1.25] font-normal min-w-0 text-foreground @min-[860px]/hero:text-[24px]">
                Where do I put the breakpoints?
              </h3>
              <p className="min-w-0 text-pretty">
                Where the content stops fitting, not where a device happens to
                be. Widen the window until a line gets too long and put the
                breakpoint there.
              </p>
            </div>
            <aside className="grid gap-0 justify-items-center text-center shadow-[inset_0_0_0_1px_var(--border)] p-6 rounded-[calc(var(--radius)*1.6)] [background:radial-gradient(90%_60%_at_0%_0%,var(--g1)_0%,transparent_72%),radial-gradient(90%_60%_at_100%_100%,var(--g2)_0%,transparent_72%),var(--card)]">
              <img
                className="max-w-full flex-none w-24 h-24 object-cover bg-card shadow-[0_0_0_1px_var(--border)] rounded-full"
                src="https://tailkits.com/ui/v2/shots/av-ravi-coelho.webp"
                alt="Portrait of John Doe"
                width="240"
                height="240"
                decoding="async"
              />
              <span className="inline-flex items-center gap-1 flex-none h-6 text-sm/5 font-medium whitespace-nowrap bg-primary text-primary-foreground shadow-none mt-6 py-0.5 px-2 rounded-full">
                Developer
              </span>
              <div className="flex flex-wrap items-center justify-center gap-2.5 mt-3">
                <a
                  className="text-foreground text-lg/7 font-semibold @min-[860px]/hero:text-[20px] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                  href="#"
                  title="Author profile"
                >
                  John Doe
                </a>
              </div>
              <p className="mt-2.5 max-w-[40em] text-[14px] leading-normal font-medium text-muted-foreground @min-[860px]/hero:text-[16px] @min-[860px]/hero:leading-[1.6]">
                John writes about layout, type and the small decisions that make
                a page feel finished. He has shipped landing pages for forty
                products.
              </p>
              <div className="flex flex-wrap justify-center gap-2.5 mt-6">
                <a
                  className="text-secondary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                  href="#"
                >
                  X
                </a>
                <a
                  className="text-secondary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] py-2 px-3 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                  href="#"
                >
                  GitHub
                </a>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </div>
  );
}
