import { Card, CardText, CardTitle } from "@/components/tailkits/ui/card";

export function CardGrid() {
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-3">
      <Card className="grid content-start gap-2">
        <CardTitle>Plain HTML</CardTitle>
        <CardText>Every part with Tailwind classes, ready to paste.</CardText>
      </Card>
      <Card className="grid content-start gap-2">
        <CardTitle>React</CardTitle>
        <CardText>The same part as a file in your project.</CardText>
      </Card>
      <Card className="grid content-start gap-2">
        <CardTitle>Tokens</CardTitle>
        <CardText>Change a colour once and every part follows.</CardText>
      </Card>
    </div>
  );
}
