import { Radio, RadioLabel } from "@/components/tailkits/ui/radio";

export function RadioRow() {
  return (
    <fieldset className="flex flex-wrap gap-5">
      <legend className="sr-only">Billing period</legend>
      <RadioLabel>
        <Radio className="mt-0.5" name="radio-period" value="yearly" defaultChecked />
        Yearly
      </RadioLabel>
      <RadioLabel>
        <Radio className="mt-0.5" name="radio-period" value="quarterly" />
        Quarterly
      </RadioLabel>
      <RadioLabel>
        <Radio className="mt-0.5" name="radio-period" value="monthly" />
        Monthly
      </RadioLabel>
    </fieldset>
  );
}
