import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/tailkits/ui/button";
import { Card, CardText, CardTitle } from "@/components/tailkits/ui/card";

export function CardWithLine() {
  return (
    <Card className="grid w-full max-w-xs content-start gap-2">
      <CardTitle>A card with a line</CardTitle>
      <CardText>
        White on the page, one hairline, 20px inside, 18px corners. For most things that sit in a
        grid.
      </CardText>
      <a
        href="#"
        className={buttonVariants({
          variant: "link",
          size: "sm",
          className: "mt-2 justify-self-start",
        })}
      >
        Read more
        <ArrowRight />
      </a>
    </Card>
  );
}
