import { Calendar } from "@/components/tailkits/ui/calendar";

export function CalendarWithLimits() {
  return (
    <Calendar
      defaultValue="2026-12-18"
      today="2026-12-24"
      min="2026-12-10"
      max="2027-01-20"
      weekStart={0}
      variant="floating"
      label="Delivery day"
      lang="en-GB"
    />
  );
}
