import { List } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/tailkits/ui/toggle-group";

export function ToggleGroupPickOne() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ToggleGroup variant="joined" role="radiogroup" aria-label="View">
        <ToggleGroupItem type="radio" name="toggle-view" value="list">
          List
        </ToggleGroupItem>
        <ToggleGroupItem type="radio" name="toggle-view" value="board" defaultChecked>
          Board
        </ToggleGroupItem>
        <ToggleGroupItem type="radio" name="toggle-view" value="calendar">
          Calendar
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup
        variant="joined"
        role="radiogroup"
        aria-label="Span"
        className="[&>label]:px-3 [&>label]:py-[7px]"
      >
        <ToggleGroupItem type="radio" name="toggle-span" value="day" defaultChecked>
          Day
        </ToggleGroupItem>
        <ToggleGroupItem type="radio" name="toggle-span" value="week">
          Week
        </ToggleGroupItem>
        <ToggleGroupItem type="radio" name="toggle-span" value="month">
          Month
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
