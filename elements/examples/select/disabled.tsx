import { Field, Label } from "@/components/tailkits/ui/field";
import { Select } from "@/components/tailkits/ui/select";

export function SelectDisabled() {
  return (
    <Field className="w-full max-w-sm">
      <Label htmlFor="select-role">Role</Label>
      <Select id="select-role" disabled defaultValue="Owner">
        <option>Owner</option>
      </Select>
    </Field>
  );
}
