import { Button } from "@/components/tailkits/ui/button";
import { Calendar } from "@/components/tailkits/ui/calendar";

export function CalendarSpan() {
  return (
    <Calendar
      mode="range"
      name="stay"
      defaultValue={["2027-01-11", "2027-01-15"]}
      today="2026-12-24"
      label="From and to"
      lang="en-GB"
    >
      <Button variant="secondary" size="sm" data-calendar-clear="">
        Clear
      </Button>
      <Button size="sm">Apply</Button>
    </Calendar>
  );
}
