import { TickList, TickListItem } from "@/components/tailkits/ui/typography";

export function TypographyList() {
  return (
    <TickList>
      <TickListItem>Plain HTML with Tailwind classes</TickListItem>
      <TickListItem>The same part as a shadcn/ui component</TickListItem>
      <TickListItem>Light and dark from the same tokens</TickListItem>
    </TickList>
  );
}
