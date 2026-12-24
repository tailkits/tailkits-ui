import { Calendar } from "@/components/tailkits/ui/calendar";

export function CalendarOneDay() {
  return (
    <Calendar
      name="launch"
      defaultValue="2026-12-28"
      today="2026-12-24"
      label="Launch date"
      lang="en-GB"
    />
  );
}
