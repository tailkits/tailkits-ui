import { Quote } from "@/components/tailkits/ui/typography";

export function TypographyQuote() {
  return (
    <figure className="m-0 grid w-full max-w-md gap-2">
      <Quote>Something a customer said about the product.</Quote>
      <figcaption className="text-sm/5 text-muted-foreground">Their name, their role</figcaption>
    </figure>
  );
}
