import { Avatar, AvatarImage } from "@/components/tailkits/ui/avatar";

export function AvatarPictures() {
  return (
    <div className="flex items-center gap-3">
      <Avatar size="lg">
        <AvatarImage
          src="https://tailkits.com/ui/v2/shots/av-mira-okafor.webp"
          alt="Mira Okafor"
          width={240}
          height={240}
        />
      </Avatar>
      <Avatar tone={2}>
        <AvatarImage
          src="https://tailkits.com/ui/v2/shots/av-sven-dekker.webp"
          alt="Sven Dekker"
          width={240}
          height={240}
        />
      </Avatar>
      <Avatar size="sm" tone={3}>
        <AvatarImage
          src="https://tailkits.com/ui/v2/shots/av-pilar-santos.webp"
          alt="Pilar Santos"
          width={240}
          height={240}
        />
      </Avatar>
      <Avatar size="xs">
        <AvatarImage
          src="https://tailkits.com/ui/v2/shots/av-kofi-mensah.webp"
          alt="Kofi Mensah"
          width={240}
          height={240}
        />
      </Avatar>
    </div>
  );
}
