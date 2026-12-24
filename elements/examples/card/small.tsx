import { Card, CardText } from "@/components/tailkits/ui/card";

export function CardSmall() {
  return (
    <Card size="sm" className="grid w-full max-w-[220px] content-start gap-1.5">
      <p className="text-sm/5 font-medium text-muted-foreground">Sections</p>
      <p className="font-heading text-[40px] leading-[1.1] tracking-[-0.02em] text-foreground lining-nums">
        400
      </p>
      <CardText>A small card: 16px inside, 16px corners.</CardText>
    </Card>
  );
}
