import * as React from "react";
import { cn } from "@/lib/utils";

const tones = {
  ink: "bg-primary",
  good: "bg-tk-good",
  danger: "bg-destructive",
};

type MeterProps = Omit<React.ComponentProps<"div">, "children"> & { value: number; min?: number; max?: number };

/** How much of something is used: an 8px bar. Name it with aria-label or aria-labelledby; say the amount in aria-valuetext. */
export function Meter({ value, min = 0, max = 100, tone = "ink", className, ...props }: MeterProps & { tone?: keyof typeof tones }) {
  const share = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
  return (
    <div role="meter" aria-valuemin={min} aria-valuemax={max} aria-valuenow={value} className={cn("h-2 rounded-full bg-foreground/11", className)} {...props}>
      <div className={cn("h-full rounded-full", tones[tone])} style={{ width: `${share}%` }} />
    </div>
  );
}

/** The same in a few steps: 3 of 4 for a strong password. */
export function MeterSteps({ value, max = 4, tone = "good", className, ...props }: Omit<MeterProps, "min"> & { tone?: keyof typeof tones }) {
  return (
    <div role="meter" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} className={cn("flex gap-1", className)} {...props}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={cn("h-1.5 flex-1 rounded-full", i < value ? tones[tone] : "bg-foreground/11")} />
      ))}
    </div>
  );
}

const rings = {
  sm: { box: "size-5", px: 20, line: 4, text: "" },
  md: { box: "size-10", px: 40, line: 4, text: "text-xs/none" },
  lg: { box: "size-14", px: 56, line: 6, text: "text-sm/none" },
};

/** A share of a whole as a ring: 56, 40 or 20px. What stands inside (a figure) is its children. */
export function MeterRing({
  value,
  min = 0,
  max = 100,
  size = "lg",
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & { value: number; min?: number; max?: number; size?: keyof typeof rings }) {
  const ring = rings[size];
  const share = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
  const r = (ring.px - ring.line) / 2;
  return (
    <span
      role="meter"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn("relative inline-grid shrink-0 place-items-center font-semibold text-foreground tabular-nums", ring.box, ring.text, className)}
      {...props}
    >
      <svg aria-hidden="true" viewBox={`0 0 ${ring.px} ${ring.px}`} fill="none" className="absolute inset-0 size-full -rotate-90">
        <circle cx={ring.px / 2} cy={ring.px / 2} r={r} strokeWidth={ring.line} className="stroke-foreground/11" />
        {share > 0 && (
          <circle
            cx={ring.px / 2}
            cy={ring.px / 2}
            r={r}
            strokeWidth={ring.line}
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={`${share} 100`}
            className="stroke-foreground"
          />
        )}
      </svg>
      {children != null && <span className="relative">{children}</span>}
    </span>
  );
}
