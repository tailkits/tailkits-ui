import { Avatar, AvatarGroup, AvatarImage } from "@/components/tailkits/ui/avatar";

export function AvatarTogether() {
  return (
    <div className="flex items-center gap-3">
      <AvatarGroup>
        <Avatar size="sm">
          <AvatarImage
            src="https://tailkits.com/ui/v2/shots/av-mira-okafor.webp"
            width={240}
            height={240}
          />
        </Avatar>
        <Avatar size="sm" tone={2}>
          <AvatarImage
            src="https://tailkits.com/ui/v2/shots/av-sven-dekker.webp"
            width={240}
            height={240}
          />
        </Avatar>
        <Avatar size="sm" tone={3}>
          SO
        </Avatar>
        <Avatar size="sm" className="text-[11px]">
          +4
        </Avatar>
      </AvatarGroup>
      <span className="text-sm/5 text-muted-foreground">7 people in this team</span>
    </div>
  );
}
