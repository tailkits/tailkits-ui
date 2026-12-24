import { Field, Label } from "@/components/tailkits/ui/field";
import { Input } from "@/components/tailkits/ui/input";

export function InputFilled() {
  return (
    <Field className="w-full max-w-sm">
      <Label htmlFor="input-name">Product name</Label>
      <Input id="input-name" defaultValue="Lumen UI" />
    </Field>
  );
}
