import { Checkbox, CheckboxLabel } from "@/components/tailkits/ui/checkbox";

export function CheckboxGroup() {
  return (
    <fieldset className="grid gap-2.5">
      <legend className="mb-2.5 text-sm/5 font-medium text-muted-foreground">Category</legend>
      <CheckboxLabel>
        <Checkbox className="mt-px" name="category" value="templates" defaultChecked />
        <span>Templates</span>
      </CheckboxLabel>
      <CheckboxLabel>
        <Checkbox className="mt-px" name="category" value="components" defaultChecked />
        <span>Components</span>
      </CheckboxLabel>
      <CheckboxLabel>
        <Checkbox className="mt-px" name="category" value="boilerplates" />
        <span>Boilerplates</span>
      </CheckboxLabel>
    </fieldset>
  );
}
