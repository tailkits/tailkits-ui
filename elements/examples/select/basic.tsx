import { Field, Label } from "@/components/tailkits/ui/field";
import { Select } from "@/components/tailkits/ui/select";

export function SelectBasic() {
  return (
    <Field className="w-full max-w-sm">
      <Label htmlFor="select-category">Category</Label>
      <Select id="select-category" defaultValue="Templates">
        <option>Templates</option>
        <option>Components</option>
        <option>Boilerplates</option>
        <option>Design</option>
      </Select>
    </Field>
  );
}
