import { Button } from "@/components/tailkits/ui/button";
import { Field, Label } from "@/components/tailkits/ui/field";
import { Fieldset, FieldsetActions, FieldsetText, Legend } from "@/components/tailkits/ui/fieldset";
import { Input } from "@/components/tailkits/ui/input";
import { Select } from "@/components/tailkits/ui/select";

export function FieldsetBilling() {
  return (
    <form className="w-full max-w-md">
      <Fieldset>
        <Legend>Billing details</Legend>
        <FieldsetText>This appears on your receipts.</FieldsetText>
        <div className="grid grid-cols-2 gap-3">
          <Field>
            <Label htmlFor="fieldset-first">First name</Label>
            <Input id="fieldset-first" defaultValue="Elif" autoComplete="given-name" />
          </Field>
          <Field>
            <Label htmlFor="fieldset-last">Last name</Label>
            <Input id="fieldset-last" defaultValue="Kaya" autoComplete="family-name" />
          </Field>
        </div>
        <Field>
          <Label htmlFor="fieldset-company">Company</Label>
          <Input id="fieldset-company" placeholder="Optional" autoComplete="organization" />
        </Field>
        <Field>
          <Label htmlFor="fieldset-country">Country</Label>
          <Select id="fieldset-country" defaultValue="Türkiye" autoComplete="country-name">
            <option>Türkiye</option>
            <option>Germany</option>
            <option>United States</option>
          </Select>
        </Field>
        <FieldsetActions>
          <Button variant="secondary">Cancel</Button>
          <Button type="submit">Save</Button>
        </FieldsetActions>
      </Fieldset>
    </form>
  );
}
