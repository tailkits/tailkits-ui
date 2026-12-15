import type { CSSProperties } from "react";

export default function LaunchBadges1() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g1:#95cea0] [--g2:#917cc2] [--hi:#ffffff73] dark:[--g1:#2c5e35] dark:[--g2:#3b2c5e] dark:[--hi:#ffffff14] @min-[860px]/hero:dark:[--g1:#2c5e35] @min-[860px]/hero:dark:[--g2:#3b2c5e] @min-[860px]/hero:dark:[--hi:#ffffff14] antialiased">
      <section className="relative py-12 px-5 @min-[860px]/hero:py-16 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))]">
        <h2 className="font-sans text-balance tracking-[-0.02em] text-sm/5 font-semibold text-center text-tk-faint">
          Celebrated on launch day
        </h2>
        <ul className="flex flex-wrap justify-center gap-3 mt-6 list-none @min-[860px]/hero:gap-4 @min-[860px]/hero:mt-8">
          <li>
            <a
              className="flex items-center gap-3 bg-card shadow-[inset_0_0_0_1px_var(--border)] pt-2 pr-4 pb-2 pl-2 rounded-[calc(var(--radius)*1.4)] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:shadow-[inset_0_0_0_1px_var(--tk-secondary-line),var(--tk-float-shadow)]"
              href="#"
            >
              <span
                className="grid place-items-center flex-none w-10 h-10 text-foreground rounded-(--radius) [background:radial-gradient(circle_at_28%_18%,var(--hi)_0%,transparent_62%),color-mix(in_srgb,var(--g1)_calc(var(--t)_*_1%),var(--g2))]"
                style={{ "--t": "0" } as CSSProperties}
              >
                <svg
                  className="flex-none w-5 h-5 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M6 3.500h8v4a4 4 0 0 1-8 0zM6 5H3.500c0 2.200 1 3.500 2.700 3.700M14 5h2.500c0 2.200-1 3.500-2.700 3.700M10 11.500v3M7 17h6M8 14.500h4" />
                </svg>
              </span>
              <span>
                <small className="block text-[14px] leading-[18px] font-medium text-muted-foreground">
                  Featured on
                </small>
                <b className="block text-[16px] leading-[22px] font-semibold text-foreground">
                  LaunchBoard
                </b>
              </span>
            </a>
          </li>
          <li>
            <a
              className="flex items-center gap-3 bg-card shadow-[inset_0_0_0_1px_var(--border)] pt-2 pr-4 pb-2 pl-2 rounded-[calc(var(--radius)*1.4)] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:shadow-[inset_0_0_0_1px_var(--tk-secondary-line),var(--tk-float-shadow)]"
              href="#"
            >
              <span
                className="grid place-items-center flex-none w-10 h-10 text-foreground rounded-(--radius) [background:radial-gradient(circle_at_28%_18%,var(--hi)_0%,transparent_62%),color-mix(in_srgb,var(--g1)_calc(var(--t)_*_1%),var(--g2))]"
                style={{ "--t": "33" } as CSSProperties}
              >
                <svg
                  className="flex-none w-5 h-5 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 2c.6 3 4.500 4.500 4.500 9a4.500 4.500 0 0 1-9 0c0-1.800 1-2.800 1.800-3.800.300 1.300 1 2 1.700 2C9.800 7 9 4.500 10 2z" />
                </svg>
              </span>
              <span>
                <small className="block text-[14px] leading-[18px] font-medium text-muted-foreground">
                  #1 Product of the Day
                </small>
                <b className="block text-[16px] leading-[22px] font-semibold text-foreground">
                  Makerlist
                </b>
              </span>
            </a>
          </li>
          <li>
            <a
              className="flex items-center gap-3 bg-card shadow-[inset_0_0_0_1px_var(--border)] pt-2 pr-4 pb-2 pl-2 rounded-[calc(var(--radius)*1.4)] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:shadow-[inset_0_0_0_1px_var(--tk-secondary-line),var(--tk-float-shadow)]"
              href="#"
            >
              <span
                className="grid place-items-center flex-none w-10 h-10 text-foreground rounded-(--radius) [background:radial-gradient(circle_at_28%_18%,var(--hi)_0%,transparent_62%),color-mix(in_srgb,var(--g1)_calc(var(--t)_*_1%),var(--g2))]"
                style={{ "--t": "66" } as CSSProperties}
              >
                <svg
                  className="flex-none w-5 h-5 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="M10 2.2l2.3 4.9 5.3.7-3.9 3.7 1 5.3L10 14.2l-4.700 2.600 1-5.300L2.400 7.800l5.300-.700z"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </span>
              <span>
                <small className="block text-[14px] leading-[18px] font-medium text-muted-foreground">
                  Top 5 of the Week
                </small>
                <b className="block text-[16px] leading-[22px] font-semibold text-foreground">
                  Shipfeed
                </b>
              </span>
            </a>
          </li>
          <li>
            <a
              className="flex items-center gap-3 bg-card shadow-[inset_0_0_0_1px_var(--border)] pt-2 pr-4 pb-2 pl-2 rounded-[calc(var(--radius)*1.4)] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:shadow-[inset_0_0_0_1px_var(--tk-secondary-line),var(--tk-float-shadow)]"
              href="#"
            >
              <span
                className="grid place-items-center flex-none w-10 h-10 text-foreground rounded-(--radius) [background:radial-gradient(circle_at_28%_18%,var(--hi)_0%,transparent_62%),color-mix(in_srgb,var(--g1)_calc(var(--t)_*_1%),var(--g2))]"
                style={{ "--t": "99" } as CSSProperties}
              >
                <svg
                  className="flex-none w-5 h-5 stroke-current [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                >
                  <circle cx="10" cy="10" r="7.5" />
                  <path d="M6.8 10.2 9 12.4l4.2-4.6" />
                </svg>
              </span>
              <span>
                <small className="block text-[14px] leading-[18px] font-medium text-muted-foreground">
                  Editor’s pick
                </small>
                <b className="block text-[16px] leading-[22px] font-semibold text-foreground">
                  Toolstack
                </b>
              </span>
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
