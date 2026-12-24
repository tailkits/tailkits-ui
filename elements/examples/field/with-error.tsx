import { Field, FieldError, Label } from "@/components/tailkits/ui/field";
import { Input } from "@/components/tailkits/ui/input";

export function FieldWithError() {
  return (
    <Field className="w-full max-w-sm">
      <Label htmlFor="field-url">Product address</Label>
      <Input
        id="field-url"
        defaultValue="lumenui"
        aria-invalid="true"
        aria-describedby="field-url-error"
      />
      <FieldError id="field-url-error">Enter an address that starts with https://</FieldError>
    </Field>
  );
}
