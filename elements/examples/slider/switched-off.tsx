import { Slider } from "@/components/tailkits/ui/slider";

export function SliderSwitchedOff() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <div className="flex justify-between gap-3 text-sm/5 font-medium">
        <label htmlFor="slider-team" className="text-foreground">
          Team seats
        </label>
        <span className="text-muted-foreground">Set by your plan</span>
      </div>
      <Slider id="slider-team" min={0} max={50} defaultValue={10} disabled />
    </div>
  );
}
