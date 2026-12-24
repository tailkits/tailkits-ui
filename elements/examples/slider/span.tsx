import { SliderRange } from "@/components/tailkits/ui/slider";

export function SliderSpan() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <div className="flex justify-between gap-3 text-sm/5 font-medium">
        <span id="slider-pages-label" className="text-foreground">
          Pages
        </span>
        <span id="slider-pages-value" className="text-muted-foreground tabular-nums">
          8 to 20
        </span>
      </div>
      <SliderRange
        name="pages"
        min={1}
        max={30}
        defaultValue={[8, 20]}
        labels={["Pages, at least", "Pages, at most"]}
        aria-labelledby="slider-pages-label"
        output="slider-pages-value"
      />
    </div>
  );
}
