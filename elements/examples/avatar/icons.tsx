import { Check, Plus, Star, User, Zap } from "lucide-react";
import { Avatar } from "@/components/tailkits/ui/avatar";

export function AvatarIcons() {
  return (
    <div className="flex items-center gap-3">
      <Avatar aria-hidden="true" className="bg-card [&_svg]:size-[18px]">
        <User />
      </Avatar>
      <Avatar aria-hidden="true" className="bg-card [&_svg]:size-[18px]">
        <Star />
      </Avatar>
      <Avatar
        aria-hidden="true"
        className="bg-primary text-primary-foreground shadow-none [&_svg]:size-[18px]"
      >
        <Zap />
      </Avatar>
      <Avatar aria-hidden="true" size="sm" className="bg-card [&_svg]:size-3.5">
        <Check />
      </Avatar>
      <Avatar aria-hidden="true" size="sm" className="bg-card [&_svg]:size-3.5">
        <Plus />
      </Avatar>
    </div>
  );
}
