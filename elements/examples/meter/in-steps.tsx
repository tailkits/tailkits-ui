import { MeterSteps } from "@/components/tailkits/ui/meter";

export function MeterInSteps() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <div className="flex justify-between gap-3 text-sm/5 font-medium">
        <span id="meter-password" className="text-foreground">
          Password
        </span>
        <span className="text-tk-good">Strong</span>
      </div>
      <MeterSteps value={3} aria-labelledby="meter-password" aria-valuetext="Strong" />
    </div>
  );
}
