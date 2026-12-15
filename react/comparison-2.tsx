export default function Comparison2() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] antialiased">
      <section className="relative pt-12 px-5 pb-14 @min-[860px]/hero:pt-20 @min-[860px]/hero:px-[max(3rem,calc(50%_-_37rem))] @min-[860px]/hero:pb-22">
        <div className="grid gap-4 justify-items-start @min-[860px]/hero:gap-5">
          <span className="inline-flex items-center gap-1.5 text-sm/5 font-medium bg-card shadow-[inset_0_0_0_1px_var(--border)] text-secondary-foreground py-1 px-2.5 rounded-full">
            Comparison
          </span>
          <h2 className="font-heading text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto] @min-[860px]/hero:text-[36px]">
            How Saaslandings compares
          </h2>
          <p className="max-w-[34em] text-[14px] leading-[1.55] text-muted-foreground text-pretty @min-[860px]/hero:text-[16px]">
            A side-by-side look at the features teams ask about most before they
            switch.
          </p>
        </div>
        <div className="mt-8 overflow-x-auto shadow-[inset_0_0_0_1px_var(--border)] rounded-[calc(var(--radius)*1.6)] @min-[860px]/hero:mt-12">
          <table className="w-full min-w-[320px] text-left text-sm/5 [border-collapse:collapse]">
            <caption className="absolute w-[1px] h-[1px] overflow-hidden whitespace-nowrap [clip-path:inset(50%)]">
              Feature comparison between Saaslandings, Tool A and Tool B
            </caption>
            <thead>
              <tr>
                <th
                  className={
                    "font-semibold text-muted-foreground text-left pt-4 pr-2 pb-4 pl-3.5 [background-color:var(--mute)] @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground"
                  }
                  scope="col"
                >
                  Feature
                </th>
                <th
                  className={
                    "is-ours font-semibold text-muted-foreground text-center py-4 px-2 [background-color:var(--mute)] @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground"
                  }
                  scope="col"
                >
                  Saaslandings
                </th>
                <th
                  className={
                    "font-semibold text-muted-foreground text-center py-4 px-2 [background-color:var(--mute)] @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground"
                  }
                  scope="col"
                >
                  Tool A
                </th>
                <th
                  className={
                    "font-semibold text-muted-foreground text-center py-4 px-2 [background-color:var(--mute)] @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground"
                  }
                  scope="col"
                >
                  Tool B
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="[border-top:1px_solid_var(--border)]">
                <th
                  className="font-medium text-foreground pt-4 pr-2 pb-4 pl-3.5 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6"
                  scope="row"
                >
                  Unlimited projects
                </th>
                <td
                  className={
                    "is-ours text-center font-medium text-muted-foreground py-4 px-2 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground [&.is-ours]:[background:color-mix(in_srgb,var(--foreground)_3%,transparent)]"
                  }
                >
                  <svg
                    className={
                      "flex-none w-5 h-5 stroke-current mx-auto text-foreground [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [&.is-no]:text-tk-faint"
                    }
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M4.5 10.5 8.5 14.5 15.5 6" />
                  </svg>
                  <span className="absolute w-[1px] h-[1px] overflow-hidden whitespace-nowrap [clip-path:inset(50%)]">
                    Included
                  </span>
                </td>
                <td
                  className={
                    "text-center font-medium text-muted-foreground py-4 px-2 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground [&.is-ours]:[background:color-mix(in_srgb,var(--foreground)_3%,transparent)]"
                  }
                >
                  <svg
                    className={
                      "flex-none w-5 h-5 stroke-current mx-auto text-foreground [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [&.is-no]:text-tk-faint"
                    }
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M4.5 10.5 8.5 14.5 15.5 6" />
                  </svg>
                  <span className="absolute w-[1px] h-[1px] overflow-hidden whitespace-nowrap [clip-path:inset(50%)]">
                    Included
                  </span>
                </td>
                <td
                  className={
                    "text-center font-medium text-muted-foreground py-4 px-2 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground [&.is-ours]:[background:color-mix(in_srgb,var(--foreground)_3%,transparent)]"
                  }
                >
                  <svg
                    className={
                      "is-no flex-none w-5 h-5 stroke-current mx-auto text-foreground [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [&.is-no]:text-tk-faint"
                    }
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M5.5 10h9" />
                  </svg>
                  <span className="absolute w-[1px] h-[1px] overflow-hidden whitespace-nowrap [clip-path:inset(50%)]">
                    Not included
                  </span>
                </td>
              </tr>
              <tr className="[border-top:1px_solid_var(--border)]">
                <th
                  className="font-medium text-foreground pt-4 pr-2 pb-4 pl-3.5 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6"
                  scope="row"
                >
                  Design tokens and themes
                </th>
                <td
                  className={
                    "is-ours text-center font-medium text-muted-foreground py-4 px-2 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground [&.is-ours]:[background:color-mix(in_srgb,var(--foreground)_3%,transparent)]"
                  }
                >
                  <svg
                    className={
                      "flex-none w-5 h-5 stroke-current mx-auto text-foreground [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [&.is-no]:text-tk-faint"
                    }
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M4.5 10.5 8.5 14.5 15.5 6" />
                  </svg>
                  <span className="absolute w-[1px] h-[1px] overflow-hidden whitespace-nowrap [clip-path:inset(50%)]">
                    Included
                  </span>
                </td>
                <td
                  className={
                    "text-center font-medium text-muted-foreground py-4 px-2 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground [&.is-ours]:[background:color-mix(in_srgb,var(--foreground)_3%,transparent)]"
                  }
                >
                  Paid add-on
                </td>
                <td
                  className={
                    "text-center font-medium text-muted-foreground py-4 px-2 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground [&.is-ours]:[background:color-mix(in_srgb,var(--foreground)_3%,transparent)]"
                  }
                >
                  <svg
                    className={
                      "is-no flex-none w-5 h-5 stroke-current mx-auto text-foreground [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [&.is-no]:text-tk-faint"
                    }
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M5.5 10h9" />
                  </svg>
                  <span className="absolute w-[1px] h-[1px] overflow-hidden whitespace-nowrap [clip-path:inset(50%)]">
                    Not included
                  </span>
                </td>
              </tr>
              <tr className="[border-top:1px_solid_var(--border)]">
                <th
                  className="font-medium text-foreground pt-4 pr-2 pb-4 pl-3.5 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6"
                  scope="row"
                >
                  React and HTML code
                </th>
                <td
                  className={
                    "is-ours text-center font-medium text-muted-foreground py-4 px-2 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground [&.is-ours]:[background:color-mix(in_srgb,var(--foreground)_3%,transparent)]"
                  }
                >
                  <svg
                    className={
                      "flex-none w-5 h-5 stroke-current mx-auto text-foreground [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [&.is-no]:text-tk-faint"
                    }
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M4.5 10.5 8.5 14.5 15.5 6" />
                  </svg>
                  <span className="absolute w-[1px] h-[1px] overflow-hidden whitespace-nowrap [clip-path:inset(50%)]">
                    Included
                  </span>
                </td>
                <td
                  className={
                    "text-center font-medium text-muted-foreground py-4 px-2 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground [&.is-ours]:[background:color-mix(in_srgb,var(--foreground)_3%,transparent)]"
                  }
                >
                  React only
                </td>
                <td
                  className={
                    "text-center font-medium text-muted-foreground py-4 px-2 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground [&.is-ours]:[background:color-mix(in_srgb,var(--foreground)_3%,transparent)]"
                  }
                >
                  <svg
                    className={
                      "flex-none w-5 h-5 stroke-current mx-auto text-foreground [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [&.is-no]:text-tk-faint"
                    }
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M4.5 10.5 8.5 14.5 15.5 6" />
                  </svg>
                  <span className="absolute w-[1px] h-[1px] overflow-hidden whitespace-nowrap [clip-path:inset(50%)]">
                    Included
                  </span>
                </td>
              </tr>
              <tr className="[border-top:1px_solid_var(--border)]">
                <th
                  className="font-medium text-foreground pt-4 pr-2 pb-4 pl-3.5 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6"
                  scope="row"
                >
                  Built-in motion
                </th>
                <td
                  className={
                    "is-ours text-center font-medium text-muted-foreground py-4 px-2 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground [&.is-ours]:[background:color-mix(in_srgb,var(--foreground)_3%,transparent)]"
                  }
                >
                  <svg
                    className={
                      "flex-none w-5 h-5 stroke-current mx-auto text-foreground [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [&.is-no]:text-tk-faint"
                    }
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M4.5 10.5 8.5 14.5 15.5 6" />
                  </svg>
                  <span className="absolute w-[1px] h-[1px] overflow-hidden whitespace-nowrap [clip-path:inset(50%)]">
                    Included
                  </span>
                </td>
                <td
                  className={
                    "text-center font-medium text-muted-foreground py-4 px-2 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground [&.is-ours]:[background:color-mix(in_srgb,var(--foreground)_3%,transparent)]"
                  }
                >
                  <svg
                    className={
                      "is-no flex-none w-5 h-5 stroke-current mx-auto text-foreground [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [&.is-no]:text-tk-faint"
                    }
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M5.5 10h9" />
                  </svg>
                  <span className="absolute w-[1px] h-[1px] overflow-hidden whitespace-nowrap [clip-path:inset(50%)]">
                    Not included
                  </span>
                </td>
                <td
                  className={
                    "text-center font-medium text-muted-foreground py-4 px-2 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground [&.is-ours]:[background:color-mix(in_srgb,var(--foreground)_3%,transparent)]"
                  }
                >
                  <svg
                    className={
                      "is-no flex-none w-5 h-5 stroke-current mx-auto text-foreground [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [&.is-no]:text-tk-faint"
                    }
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M5.5 10h9" />
                  </svg>
                  <span className="absolute w-[1px] h-[1px] overflow-hidden whitespace-nowrap [clip-path:inset(50%)]">
                    Not included
                  </span>
                </td>
              </tr>
              <tr className="[border-top:1px_solid_var(--border)]">
                <th
                  className="font-medium text-foreground pt-4 pr-2 pb-4 pl-3.5 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6"
                  scope="row"
                >
                  AI agent access (MCP)
                </th>
                <td
                  className={
                    "is-ours text-center font-medium text-muted-foreground py-4 px-2 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground [&.is-ours]:[background:color-mix(in_srgb,var(--foreground)_3%,transparent)]"
                  }
                >
                  <svg
                    className={
                      "flex-none w-5 h-5 stroke-current mx-auto text-foreground [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [&.is-no]:text-tk-faint"
                    }
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M4.5 10.5 8.5 14.5 15.5 6" />
                  </svg>
                  <span className="absolute w-[1px] h-[1px] overflow-hidden whitespace-nowrap [clip-path:inset(50%)]">
                    Included
                  </span>
                </td>
                <td
                  className={
                    "text-center font-medium text-muted-foreground py-4 px-2 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground [&.is-ours]:[background:color-mix(in_srgb,var(--foreground)_3%,transparent)]"
                  }
                >
                  <svg
                    className={
                      "is-no flex-none w-5 h-5 stroke-current mx-auto text-foreground [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [&.is-no]:text-tk-faint"
                    }
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M5.5 10h9" />
                  </svg>
                  <span className="absolute w-[1px] h-[1px] overflow-hidden whitespace-nowrap [clip-path:inset(50%)]">
                    Not included
                  </span>
                </td>
                <td
                  className={
                    "text-center font-medium text-muted-foreground py-4 px-2 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground [&.is-ours]:[background:color-mix(in_srgb,var(--foreground)_3%,transparent)]"
                  }
                >
                  <svg
                    className={
                      "is-no flex-none w-5 h-5 stroke-current mx-auto text-foreground [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [&.is-no]:text-tk-faint"
                    }
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M5.5 10h9" />
                  </svg>
                  <span className="absolute w-[1px] h-[1px] overflow-hidden whitespace-nowrap [clip-path:inset(50%)]">
                    Not included
                  </span>
                </td>
              </tr>
              <tr className="[border-top:1px_solid_var(--border)]">
                <th
                  className="font-medium text-foreground pt-4 pr-2 pb-4 pl-3.5 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6"
                  scope="row"
                >
                  Team seats
                </th>
                <td
                  className={
                    "is-ours text-center font-medium text-muted-foreground py-4 px-2 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground [&.is-ours]:[background:color-mix(in_srgb,var(--foreground)_3%,transparent)]"
                  }
                >
                  Up to 10
                </td>
                <td
                  className={
                    "text-center font-medium text-muted-foreground py-4 px-2 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground [&.is-ours]:[background:color-mix(in_srgb,var(--foreground)_3%,transparent)]"
                  }
                >
                  Up to 3
                </td>
                <td
                  className={
                    "text-center font-medium text-muted-foreground py-4 px-2 @min-[860px]/hero:py-4.5 @min-[860px]/hero:px-6 [&.is-ours]:text-foreground [&.is-ours]:[background:color-mix(in_srgb,var(--foreground)_3%,transparent)]"
                  }
                >
                  <svg
                    className={
                      "flex-none w-5 h-5 stroke-current mx-auto text-foreground [fill:none] [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round] [&.is-no]:text-tk-faint"
                    }
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                  >
                    <path d="M4.5 10.5 8.5 14.5 15.5 6" />
                  </svg>
                  <span className="absolute w-[1px] h-[1px] overflow-hidden whitespace-nowrap [clip-path:inset(50%)]">
                    Included
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
          <p className="text-sm/5 text-tk-faint">
            Last reviewed January 2027. Tell us if something changed.
          </p>
          <a
            className="text-primary-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            Try Saaslandings free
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
          </a>
        </div>
      </section>
    </div>
  );
}
