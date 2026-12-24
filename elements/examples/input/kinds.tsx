import { Field, Label } from "@/components/tailkits/ui/field";
import { Input } from "@/components/tailkits/ui/input";

export function InputKinds() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <Field>
        <Label htmlFor="input-password">Password</Label>
        <Input
          id="input-password"
          type="password"
          defaultValue="correct horse"
          autoComplete="new-password"
        />
      </Field>
      <Field>
        <Label htmlFor="input-date">Launch date</Label>
        <Input id="input-date" type="date" defaultValue="2026-12-28" />
      </Field>
      <Field>
        <Label htmlFor="input-seats">Seats</Label>
        <Input id="input-seats" type="number" defaultValue={5} min={1} max={50} />
      </Field>
    </div>
  );
}
