import { Separator } from "@/components/tailkits/ui/separator";

export function SeparatorDown() {
  return (
    <div className="flex items-center gap-3 text-sm/5 font-medium text-muted-foreground">
      <span>Sections</span>
      <Separator orientation="vertical" className="h-4 self-auto" />
      <span>Templates</span>
      <Separator orientation="vertical" className="h-4 self-auto" />
      <span>Elements</span>
    </div>
  );
}
