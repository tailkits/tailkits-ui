import { Radio, RadioCard } from "@/components/tailkits/ui/radio";

export function RadioCards() {
  return (
    <fieldset className="grid w-full max-w-sm gap-3">
      <legend className="sr-only">Plan</legend>
      <RadioCard>
        <Radio className="mt-0.5" name="radio-plan" value="solo" defaultChecked />
        <span className="grid min-w-0 flex-auto gap-0.5 text-sm/5">
          <span className="font-semibold text-foreground">Solo</span>
          <span className="text-muted-foreground">One person, every project.</span>
        </span>
        <span className="text-sm/5 font-medium whitespace-nowrap text-foreground tabular-nums">
          [PRICE]
        </span>
      </RadioCard>
      <RadioCard>
        <Radio className="mt-0.5" name="radio-plan" value="team" />
        <span className="grid min-w-0 flex-auto gap-0.5 text-sm/5">
          <span className="font-semibold text-foreground">Team</span>
          <span className="text-muted-foreground">Up to ten people.</span>
        </span>
        <span className="text-sm/5 font-medium whitespace-nowrap text-foreground tabular-nums">
          [PRICE]
        </span>
      </RadioCard>
    </fieldset>
  );
}
