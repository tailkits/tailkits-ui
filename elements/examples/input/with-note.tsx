import { Field, Hint, Label } from "@/components/tailkits/ui/field";
import { Input } from "@/components/tailkits/ui/input";

export function InputWithNote() {
  return (
    <Field className="w-full max-w-sm">
      <Label htmlFor="input-email">Work email</Label>
      <Input
        id="input-email"
        type="email"
        placeholder="you@company.com"
        aria-describedby="input-email-hint"
      />
      <Hint id="input-email-hint">We reply within one working day.</Hint>
    </Field>
  );
}
