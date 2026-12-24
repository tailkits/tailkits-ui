import { Check, Clock } from "lucide-react";
import {
  Timeline,
  TimelineItem,
  TimelineText,
  TimelineTime,
  TimelineTitle,
} from "@/components/tailkits/ui/timeline";

export function TimelineReleases() {
  return (
    <Timeline className="w-full max-w-sm">
      <TimelineItem done icon={<Check strokeWidth={2.5} />}>
        <TimelineTime>
          <time dateTime="2026-12-18">18 Dec 2026</time>
        </TimelineTime>
        <TimelineTitle>Version 2.4</TimelineTitle>
        <TimelineText>Six new starter styles and a faster preview.</TimelineText>
      </TimelineItem>
      <TimelineItem done icon={<Check strokeWidth={2.5} />}>
        <TimelineTime>
          <time dateTime="2026-12-07">7 Dec 2026</time>
        </TimelineTime>
        <TimelineTitle>Tailkits UI v2</TimelineTitle>
        <TimelineText>Every section drawn again.</TimelineText>
      </TimelineItem>
      <TimelineItem icon={<Clock />}>
        <TimelineTime>Next</TimelineTime>
        <TimelineTitle>Elements</TimelineTitle>
        <TimelineText>The small parts, as code.</TimelineText>
      </TimelineItem>
    </Timeline>
  );
}
