import { Checkbox, CheckboxLabel } from "@/components/tailkits/ui/checkbox";
import { Fieldset, FieldsetText, Legend } from "@/components/tailkits/ui/fieldset";

export function FieldsetChoices() {
  return (
    <Fieldset className="w-full max-w-sm">
      <Legend>Email me about</Legend>
      <FieldsetText>You can change this at any time.</FieldsetText>
      <CheckboxLabel>
        <Checkbox className="mt-px" name="about" value="releases" defaultChecked />
        <span>New releases</span>
      </CheckboxLabel>
      <CheckboxLabel>
        <Checkbox className="mt-px" name="about" value="tips" />
        <span>Tips for the sections</span>
      </CheckboxLabel>
      <CheckboxLabel>
        <Checkbox className="mt-px" name="about" value="offers" />
        <span>Offers</span>
      </CheckboxLabel>
    </Fieldset>
  );
}
