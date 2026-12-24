import { Field, Label } from "@/components/tailkits/ui/field";
import { Input } from "@/components/tailkits/ui/input";

export function FieldInARow() {
  return (
    <div className="grid w-full max-w-md grid-cols-2 gap-3">
      <Field>
        <Label htmlFor="field-first">First name</Label>
        <Input id="field-first" defaultValue="Elif" autoComplete="given-name" />
      </Field>
      <Field>
        <Label htmlFor="field-last">Last name</Label>
        <Input id="field-last" defaultValue="Kaya" autoComplete="family-name" />
      </Field>
    </div>
  );
}
