import { Display, Heading, Subheading, Title } from "@/components/tailkits/ui/typography";

export function TypographyHeadlines() {
  return (
    <div className="grid w-full max-w-2xl gap-6">
      <Display>Sections, then parts</Display>
      <Title>Every colour is a token</Title>
      <Heading>What changed this month</Heading>
      <Subheading>A card with a line</Subheading>
    </div>
  );
}
