import { Switch } from "@/components/tailkits/ui/switch";

export function SwitchAlone() {
  return (
    <div className="flex items-center gap-4">
      <Switch aria-label="Notifications" defaultChecked />
      <Switch aria-label="Sounds" />
      <Switch aria-label="Beta features" disabled />
    </div>
  );
}
