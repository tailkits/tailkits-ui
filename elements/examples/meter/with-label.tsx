import { Meter } from "@/components/tailkits/ui/meter";

export function MeterWithLabel() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <div className="grid gap-2">
        <div className="flex justify-between gap-3 text-sm/5 font-medium">
          <span id="meter-storage" className="text-foreground">
            Storage
          </span>
          <span className="text-muted-foreground tabular-nums">7.2 of 10 GB</span>
        </div>
        <Meter value={7.2} max={10} aria-labelledby="meter-storage" aria-valuetext="7.2 of 10 GB" />
        <p className="text-sm/5 text-tk-faint">2.8 GB left on the Solo plan.</p>
      </div>
      <div className="grid gap-2">
        <div className="flex justify-between gap-3 text-sm/5 font-medium">
          <span id="meter-calls" className="text-foreground">
            API calls
          </span>
          <span className="text-muted-foreground tabular-nums">9,600 of 10,000</span>
        </div>
        <Meter
          value={9600}
          max={10000}
          tone="danger"
          aria-labelledby="meter-calls"
          aria-valuetext="9,600 of 10,000"
        />
        <p className="text-sm/5 font-medium text-destructive">Almost at this month's limit.</p>
      </div>
    </div>
  );
}
