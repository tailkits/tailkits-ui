import { Switch } from "@/components/tailkits/ui/switch";

export function SwitchWithLabel() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <label className="flex cursor-pointer items-center gap-2.5 text-sm/5 font-medium text-foreground">
        <Switch name="dark" defaultChecked />
        Dark mode
      </label>
      <label className="flex cursor-pointer items-center gap-2.5 text-sm/5 font-medium text-muted-foreground">
        <Switch name="comments" />
        Comments
      </label>
    </div>
  );
}
