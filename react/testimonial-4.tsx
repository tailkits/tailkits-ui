export default function Testimonial4() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--g0:#e8eef0] [--g1:#bfece3] [--g2:#e2d6ff] dark:[--g0:#172024] dark:[--g1:#14524a] dark:[--g2:#3a2b7a] @min-[860px]/hero:dark:[--g0:#172024] @min-[860px]/hero:dark:[--g1:#14524a] @min-[860px]/hero:dark:[--g2:#3a2b7a] antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="relative overflow-hidden py-10 px-5 rounded-[calc(var(--radius)*1.8)] [background:radial-gradient(70%_90%_at_0%_0%,var(--g1)_0%,transparent_72%),radial-gradient(70%_90%_at_100%_100%,var(--g2)_0%,transparent_72%),var(--g0)] @min-[860px]/hero:py-20 @min-[860px]/hero:px-[max(3.5rem,calc(50%_-_36.5rem))] @min-[860px]/hero:rounded-[calc(var(--radius)*2.4)]">
          <div className="grid gap-6 justify-items-center text-center @min-[860px]/hero:gap-8">
            <img
              className="max-w-full flex-none w-16 h-16 object-cover bg-tk-av-1 shadow-[0_0_0_1.5px_var(--card)] rounded-full"
              src="https://tailkits.com/ui/v2/shots/av-priya-raman.webp"
              alt=""
              width="240"
              height="240"
              decoding="async"
            />
            <blockquote className="font-heading font-normal text-[22px] leading-[1.3] tracking-[-0.015em] text-foreground text-pretty max-w-[24em] @min-[860px]/hero:text-[30px] @min-[860px]/hero:leading-[1.25]">
              “The code reads like something our own team would write. Nothing
              to untangle and nothing to rename.”
            </blockquote>
            <div>
              <b
                style={{
                  display: "block",
                  fontSize: "14px",
                  fontWeight: "600",
                }}
              >
                Priya Raman
              </b>
              <span className="text-sm/5 text-tk-faint">
                CTO, Thistle Studio
              </span>
            </div>
            <div
              className="flex items-center gap-1.5"
              role="img"
              aria-label="Slide 1 of 4"
            >
              <i className="w-5 h-1.5 bg-foreground opacity-100 rounded-[calc(var(--radius)*9.9)]" />
              <i className="w-1.5 h-1.5 bg-foreground opacity-25 rounded-[calc(var(--radius)*9.9)]" />
              <i className="w-1.5 h-1.5 bg-foreground opacity-25 rounded-[calc(var(--radius)*9.9)]" />
              <i className="w-1.5 h-1.5 bg-foreground opacity-25 rounded-[calc(var(--radius)*9.9)]" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
