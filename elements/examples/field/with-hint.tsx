import { Field, Hint, Label } from "@/components/tailkits/ui/field";
import { Input } from "@/components/tailkits/ui/input";

export function FieldWithHint() {
  return (
    <Field className="w-full max-w-sm">
      <Label htmlFor="field-email">Work email</Label>
      <Input
        id="field-email"
        type="email"
        placeholder="you@company.com"
        aria-describedby="field-email-hint"
      />
      <Hint id="field-email-hint">We reply within one working day.</Hint>
    </Field>
  );
}
