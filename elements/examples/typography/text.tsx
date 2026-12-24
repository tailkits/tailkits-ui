import { Caption, Small, Text } from "@/components/tailkits/ui/typography";

export function TypographyText() {
  return (
    <div className="grid w-full max-w-xl gap-4">
      <Text>
        Each part is plain HTML with Tailwind classes. Change a token and{" "}
        <a href="#">every part follows</a>; <code>--radius</code> moves all the corners at once.
      </Text>
      <div className="grid gap-1">
        <Small>We reply within one working day.</Small>
        <Caption>Updated 18 Dec 2026</Caption>
      </div>
    </div>
  );
}
