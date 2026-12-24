import { Label } from "@/components/tailkits/ui/field";
import { NumberField } from "@/components/tailkits/ui/number-field";

export function NumberFieldAtTheLeast() {
  return (
    <div className="grid justify-items-start gap-1.5">
      <Label htmlFor="number-least">At the least</Label>
      <NumberField id="number-least" min={1} max={50} defaultValue={1} />
    </div>
  );
}
