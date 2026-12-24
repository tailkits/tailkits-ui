import { CalendarDays } from "lucide-react";
import { Calendar } from "@/components/tailkits/ui/calendar";
import { Popover } from "@/components/tailkits/ui/popover";

export function CalendarDateField() {
  return (
    <div className="grid w-75 max-w-full gap-1.5">
      <span id="calendar-field-label" className="text-sm/5 font-medium text-foreground">
        Launch date
      </span>
      <button
        type="button"
        popoverTarget="calendar-field"
        aria-labelledby="calendar-field-label calendar-field-value"
        className="flex cursor-pointer items-center gap-2 rounded-(--radius) bg-card px-3 py-2.5 text-left text-sm/5 font-medium text-foreground shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] outline-none focus-visible:shadow-[inset_0_0_0_1.5px_var(--foreground)]"
      >
        <CalendarDays aria-hidden="true" className="size-4 shrink-0 text-tk-faint" />
        <span id="calendar-field-value" data-placeholder="Choose a day">
          28 Dec 2026
        </span>
      </button>
      <Popover id="calendar-field" aria-label="Choose the launch date" className="w-auto">
        <Calendar
          variant="plain"
          name="launch-date"
          defaultValue="2026-12-28"
          today="2026-12-24"
          output="calendar-field-value"
          label="Launch date"
          lang="en-GB"
        />
      </Popover>
    </div>
  );
}
