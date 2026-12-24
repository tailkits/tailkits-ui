import { Field, FieldError, Label } from "@/components/tailkits/ui/field";
import { Input } from "@/components/tailkits/ui/input";

export function InputInvalid() {
  return (
    <Field className="w-full max-w-sm">
      <Label htmlFor="input-url">Product address</Label>
      <Input
        id="input-url"
        type="url"
        defaultValue="lumenui"
        aria-invalid="true"
        aria-describedby="input-url-error"
      />
      <FieldError id="input-url-error">Enter an address that starts with https://</FieldError>
    </Field>
  );
}
