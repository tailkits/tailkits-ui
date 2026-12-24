import { Field, Hint, Label } from "@/components/tailkits/ui/field";
import { Select } from "@/components/tailkits/ui/select";

export function SelectWithGroups() {
  return (
    <Field className="w-full max-w-sm">
      <Label htmlFor="select-stack">Framework</Label>
      <Select id="select-stack" defaultValue="" aria-describedby="select-stack-hint">
        <option value="" disabled>
          Choose a framework
        </option>
        <optgroup label="React">
          <option>Next.js</option>
          <option>Remix</option>
        </optgroup>
        <optgroup label="Others">
          <option>Astro</option>
          <option>Laravel</option>
        </optgroup>
      </Select>
      <Hint id="select-stack-hint">The template is built for this one.</Hint>
    </Field>
  );
}
