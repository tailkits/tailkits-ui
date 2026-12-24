import { Badge } from "@/components/tailkits/ui/badge";

export function BadgeKinds() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge size="sm">New</Badge>
      <Badge size="sm" variant="ink">
        Popular
      </Badge>
      <Badge size="sm" variant="muted">
        Draft
      </Badge>
      <Badge size="sm" variant="accent">
        Launch sale
      </Badge>
      <Badge size="sm" variant="accent">
        Updated
      </Badge>
    </div>
  );
}
