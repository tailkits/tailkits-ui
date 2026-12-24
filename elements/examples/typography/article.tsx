import {
  Caption,
  Heading,
  Text,
  TickList,
  TickListItem,
  Title,
} from "@/components/tailkits/ui/typography";

export function TypographyArticle() {
  return (
    <article className="grid w-full max-w-xl gap-4">
      <Caption>Changelog · 18 Dec 2026</Caption>
      <Title>Six new starter styles</Title>
      <Text>
        A starter style sets the fonts, the colours and the corners of every section at once.{" "}
        <strong>Six more</strong> are in the picker from today.
      </Text>
      <Heading className="mt-2">What is in them</Heading>
      <TickList>
        <TickListItem>Two serif pairs and four sans pairs</TickListItem>
        <TickListItem>A light and a dark set of tokens for each</TickListItem>
      </TickList>
    </article>
  );
}
