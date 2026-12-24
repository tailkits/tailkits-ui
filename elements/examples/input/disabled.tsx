import { Field, Label } from "@/components/tailkits/ui/field";
import { Input } from "@/components/tailkits/ui/input";

export function InputDisabled() {
  return (
    <Field className="w-full max-w-sm">
      <Label htmlFor="input-plan">Seats</Label>
      <Input id="input-plan" defaultValue="Set by your plan" disabled />
    </Field>
  );
}
