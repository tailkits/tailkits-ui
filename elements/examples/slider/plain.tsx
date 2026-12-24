import { Slider } from "@/components/tailkits/ui/slider";

export function SliderPlain() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <div className="flex justify-between gap-3 text-sm/5 font-medium">
        <label htmlFor="slider-corners" className="text-foreground">
          Corners
        </label>
        <output
          id="slider-corners-value"
          htmlFor="slider-corners"
          className="text-muted-foreground tabular-nums"
        >
          10px
        </output>
      </div>
      <Slider
        id="slider-corners"
        min={0}
        max={24}
        defaultValue={10}
        output="slider-corners-value"
        format="{0}px"
      />
    </div>
  );
}
