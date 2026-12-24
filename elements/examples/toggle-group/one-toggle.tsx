import { Star } from "lucide-react";
import { Toggle } from "@/components/tailkits/ui/toggle-group";

export function ToggleGroupOneToggle() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Toggle>
        <Star />
        <span className="group-has-checked:hidden">Follow</span>
        <span className="hidden group-has-checked:inline">Following</span>
      </Toggle>
      <Toggle defaultChecked>
        <Star />
        <span className="group-has-checked:hidden">Follow</span>
        <span className="hidden group-has-checked:inline">Following</span>
      </Toggle>
    </div>
  );
}
