export default function Contact3() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g1:#a0a8b8] [--g2:#f0c8b0] dark:[--g1:#2c3444] dark:[--g2:#6c3c20] @min-[860px]/hero:dark:[--g1:#2c3444] @min-[860px]/hero:dark:[--g2:#6c3c20] antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div
          className="absolute -z-1 inset-0 [background:radial-gradient(100%_34%_at_0%_0%,var(--g2)_0%,transparent_72%),radial-gradient(100%_34%_at_100%_100%,var(--g1)_0%,transparent_72%)] @min-[860px]/hero:[background:radial-gradient(44%_80%_at_-4%_0%,var(--g2)_0%,transparent_70%),radial-gradient(50%_90%_at_104%_100%,var(--g1)_0%,transparent_70%)]"
          aria-hidden="true"
        />
        <div className="grid gap-8 @min-[860px]/hero:gap-18 @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_minmax(0px,1fr)] @min-[860px]/hero:items-center">
          <div className="grid gap-7 justify-items-start content-start min-w-0 @min-[860px]/hero:gap-8">
            <div className="grid gap-4 justify-items-start @min-[860px]/hero:gap-5">
              <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
                Contact
              </span>
              <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
                Engage with our team of professionals
              </h2>
              <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
                By contacting our team, you open the doors to a world of
                possibilities. Our dedicated professionals are ready to engage
                with you.
              </p>
            </div>
            <a
              className="text-primary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              <svg
                className="w-4 h-4 stroke-current opacity-75 [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                aria-hidden="true"
                viewBox="0 0 20 20"
              >
                <path d="M4 4.500h12v9H9l-3.500 3v-3H4z" />
              </svg>
              Contact us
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
            </a>
          </div>
          <img
            className="max-w-none relative place-items-center w-full aspect-[4/3] shadow-none bg-tk-ph-bg bg-none h-auto object-cover object-[50%_40%] rounded-[calc(var(--radius)*1.4)] [border-top:1px_solid_var(--tk-ph-line)] [border-right:1px_solid_var(--tk-ph-line)] [border-bottom:1px_solid_var(--tk-ph-line)] [border-left:1px_solid_var(--tk-ph-line)] @min-[860px]/hero:rounded-[calc(var(--radius)*1.6)]"
            src="https://tailkits.com/ui/v2/shots/photo-contact-3.webp"
            alt="Five people laughing around a table in a bright studio"
            width="1200"
            height="900"
            decoding="async"
          />
        </div>
      </section>
    </div>
  );
}
