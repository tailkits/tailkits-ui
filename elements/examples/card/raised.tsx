import { Card, CardText, CardTitle } from "@/components/tailkits/ui/card";

export function CardRaised() {
  return (
    <Card variant="raised" className="grid w-full max-w-xs content-start gap-3 p-2">
      <div
        aria-hidden="true"
        className="h-[132px] rounded-xl bg-tk-ph-bg [background-image:radial-gradient(60%_80%_at_22%_28%,var(--g1)_0%,transparent_70%),radial-gradient(70%_90%_at_82%_78%,var(--g2)_0%,transparent_72%)] [--g1:#ffdcae] [--g2:#c3aee6] dark:[--g1:#5c4226] dark:[--g2:#3d2f5c]"
      />
      <div className="grid gap-1 px-3 pt-1 pb-3">
        <CardTitle>A raised card</CardTitle>
        <CardText>
          The soft shadow is kept for what sits above the page: a picture's frame, a panel, a bar.
        </CardText>
      </div>
    </Card>
  );
}
