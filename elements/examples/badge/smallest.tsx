import { Badge } from "@/components/tailkits/ui/badge";

export function BadgeSmallest() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge size="xs">v2.4</Badge>
      <Badge size="xs" variant="ink">
        Pro
      </Badge>
      <Badge size="xs" variant="muted">
        12 new
      </Badge>
      <Badge size="xs" variant="accent">
        Beta
      </Badge>
    </div>
  );
}
