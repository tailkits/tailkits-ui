import { Label } from "@/components/tailkits/ui/field";
import { NumberField } from "@/components/tailkits/ui/number-field";

export function NumberFieldSmall() {
  return (
    <div className="flex flex-wrap items-end gap-4">
      <div className="grid justify-items-start gap-1.5">
        <Label htmlFor="number-copies">Copies</Label>
        <NumberField
          id="number-copies"
          size="sm"
          min={0}
          max={99}
          defaultValue={2}
          className="w-28"
        />
      </div>
      <div className="grid justify-items-start gap-1.5">
        <Label htmlFor="number-step">In steps of five</Label>
        <NumberField
          id="number-step"
          size="sm"
          min={0}
          max={100}
          step={5}
          defaultValue={25}
          className="w-28"
        />
      </div>
      <div className="grid justify-items-start gap-1.5">
        <Label htmlFor="number-off">Set by your plan</Label>
        <NumberField id="number-off" size="sm" defaultValue={3} disabled className="w-28" />
      </div>
    </div>
  );
}
