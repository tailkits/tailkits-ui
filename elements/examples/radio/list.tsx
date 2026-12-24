import { Radio, RadioLabel } from "@/components/tailkits/ui/radio";

export function RadioList() {
  return (
    <fieldset className="grid gap-3">
      <legend className="mb-3 text-sm/5 font-medium text-muted-foreground">Send me</legend>
      <RadioLabel>
        <Radio className="mt-0.5" name="radio-mail" value="all" defaultChecked />
        <span>
          Everything
          <span className="block font-normal text-muted-foreground">
            Releases, tips and offers.
          </span>
        </span>
      </RadioLabel>
      <RadioLabel>
        <Radio className="mt-0.5" name="radio-mail" value="releases" />
        <span>
          Releases only
          <span className="block font-normal text-muted-foreground">
            One email for each new version.
          </span>
        </span>
      </RadioLabel>
      <RadioLabel>
        <Radio className="mt-0.5" name="radio-mail" value="none" disabled />
        <span>Nothing</span>
      </RadioLabel>
    </fieldset>
  );
}
