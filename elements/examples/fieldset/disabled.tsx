import { Field, Label } from "@/components/tailkits/ui/field";
import { Fieldset, FieldsetText, Legend } from "@/components/tailkits/ui/fieldset";
import { Input } from "@/components/tailkits/ui/input";

export function FieldsetDisabled() {
  return (
    <Fieldset className="w-full max-w-sm" disabled>
      <Legend>Team</Legend>
      <FieldsetText>Only an owner can change the team.</FieldsetText>
      <Field>
        <Label htmlFor="fieldset-team">Team name</Label>
        <Input id="fieldset-team" defaultValue="Lumen" />
      </Field>
    </Fieldset>
  );
}
