import { Badge } from "@/components/tailkits/ui/badge";

export function BadgeLabels() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge>Design tokens</Badge>
      <Badge>Tailkits UI</Badge>
      <Badge>400 sections</Badge>
    </div>
  );
}
