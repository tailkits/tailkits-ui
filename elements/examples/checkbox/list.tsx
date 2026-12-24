import { Checkbox, CheckboxLabel, CheckboxNote } from "@/components/tailkits/ui/checkbox";

export function CheckboxList() {
  return (
    <div className="grid gap-3">
      <CheckboxLabel>
        <Checkbox className="mt-px" name="updates" defaultChecked />
        <span>
          Product updates
          <CheckboxNote>New sections and templates, about twice a month.</CheckboxNote>
        </span>
      </CheckboxLabel>
      <CheckboxLabel>
        <Checkbox className="mt-px" name="digest" />
        <span>Weekly digest</span>
      </CheckboxLabel>
      <CheckboxLabel>
        <Checkbox className="mt-px" name="offers" disabled />
        <span>Partner offers</span>
      </CheckboxLabel>
    </div>
  );
}
