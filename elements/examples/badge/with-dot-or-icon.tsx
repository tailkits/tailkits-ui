import { Star, Zap } from "lucide-react";
import { Badge, BadgeDot } from "@/components/tailkits/ui/badge";

export function BadgeWithDotOrIcon() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge>
        <BadgeDot className="text-tk-good" />
        Live
      </Badge>
      <Badge>
        <Zap />
        Free
      </Badge>
      <Badge>
        <Star />
        Editor's pick
      </Badge>
    </div>
  );
}
