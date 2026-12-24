import { CreditCard, Mail, UserPlus } from "lucide-react";
import {
  Timeline,
  TimelineItem,
  TimelineText,
  TimelineTitle,
} from "@/components/tailkits/ui/timeline";

export function TimelineActivity() {
  return (
    <Timeline className="w-full max-w-sm">
      <TimelineItem icon={<UserPlus />} className="pb-5">
        <TimelineTitle className="mt-0 pt-1 text-sm/6 font-medium">
          Mert Aydın joined the team
        </TimelineTitle>
        <TimelineText className="text-tk-faint">Today, 09:12</TimelineText>
      </TimelineItem>
      <TimelineItem icon={<CreditCard />} className="pb-5">
        <TimelineTitle className="mt-0 pt-1 text-sm/6 font-medium">
          The Solo plan was renewed
        </TimelineTitle>
        <TimelineText className="text-tk-faint">Yesterday, 18:40</TimelineText>
      </TimelineItem>
      <TimelineItem icon={<Mail />}>
        <TimelineTitle className="mt-0 pt-1 text-sm/6 font-medium">
          A receipt was sent
        </TimelineTitle>
        <TimelineText className="text-tk-faint">Yesterday, 18:41</TimelineText>
      </TimelineItem>
    </Timeline>
  );
}
