import { Avatar } from "@/components/tailkits/ui/avatar";

export function AvatarSizes() {
  return (
    <div className="flex items-center gap-3">
      <Avatar size="lg" role="img" aria-label="Elif Kaya">
        EK
      </Avatar>
      <Avatar tone={2} role="img" aria-label="Mert Aydın">
        MA
      </Avatar>
      <Avatar size="sm" tone={3} role="img" aria-label="Selin Öz">
        SO
      </Avatar>
      <Avatar size="xs" role="img" aria-label="Jo Lind">
        JL
      </Avatar>
    </div>
  );
}
