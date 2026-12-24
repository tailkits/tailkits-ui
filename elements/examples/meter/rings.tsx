import { MeterRing } from "@/components/tailkits/ui/meter";

export function MeterRings() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      <MeterRing value={64} aria-label="Storage used">
        64%
      </MeterRing>
      <MeterRing value={25} aria-label="Seats taken">
        25%
      </MeterRing>
      <MeterRing value={80} size="md" aria-label="Score">
        80
      </MeterRing>
      <span className="inline-flex items-center gap-2">
        <MeterRing value={50} size="sm" aria-labelledby="meter-half" />
        <span id="meter-half" className="text-sm/5 text-muted-foreground">
          Half done
        </span>
      </span>
    </div>
  );
}
