import { Switch, SwitchRow } from "@/components/tailkits/ui/switch";

export function SwitchRows() {
  return (
    <div className="w-full max-w-sm">
      <SwitchRow>
        <span className="grid min-w-0 gap-0.5 text-sm/5">
          <span className="font-medium text-foreground">Bill yearly</span>
          <span className="text-muted-foreground">Two payments fewer a year.</span>
        </span>
        <Switch name="yearly" defaultChecked />
      </SwitchRow>
      <SwitchRow>
        <span className="grid min-w-0 gap-0.5 text-sm/5">
          <span className="font-medium text-foreground">Weekly digest</span>
          <span className="text-muted-foreground">New tools, every Friday.</span>
        </span>
        <Switch name="digest" />
      </SwitchRow>
      <SwitchRow>
        <span className="grid min-w-0 gap-0.5 text-sm/5">
          <span className="font-medium text-foreground">Team seats</span>
          <span className="text-muted-foreground">Set by your plan.</span>
        </span>
        <Switch name="seats" disabled />
      </SwitchRow>
    </div>
  );
}
