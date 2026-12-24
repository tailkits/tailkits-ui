import { Hint, Label } from "@/components/tailkits/ui/field";
import { NumberField } from "@/components/tailkits/ui/number-field";

export function NumberFieldSeats() {
  return (
    <div className="grid justify-items-start gap-1.5">
      <Label htmlFor="number-seats">Seats</Label>
      <NumberField
        id="number-seats"
        name="seats"
        min={1}
        max={50}
        defaultValue={5}
        aria-describedby="number-seats-hint"
      />
      <Hint id="number-seats-hint">From 1 to 50 seats.</Hint>
    </div>
  );
}
