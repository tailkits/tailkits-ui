import { Slider } from "@/components/tailkits/ui/slider";

export function SliderWithMarks() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <div className="flex justify-between gap-3 text-sm/5 font-medium">
        <label htmlFor="slider-seats" className="text-foreground">
          Seats
        </label>
        <output
          id="slider-seats-value"
          htmlFor="slider-seats"
          className="text-muted-foreground tabular-nums"
        >
          50 seats
        </output>
      </div>
      <Slider
        id="slider-seats"
        name="seats"
        min={0}
        max={100}
        step={5}
        defaultValue={50}
        output="slider-seats-value"
        format="{0} seats"
      />
      <div aria-hidden="true" className="flex justify-between px-2.5 text-xs/4 text-tk-faint">
        <span className="flex w-0 justify-center">0</span>
        <span className="flex w-0 justify-center">25</span>
        <span className="flex w-0 justify-center">50</span>
        <span className="flex w-0 justify-center">75</span>
        <span className="flex w-0 justify-center">100</span>
      </div>
    </div>
  );
}
