import { Code } from "@/components/tailkits/ui/code";

export function CodeInSentence() {
  return (
    <p className="max-w-md text-base/[1.55] text-muted-foreground">
      Change a token and every part follows; <Code size="sm">--radius</Code> moves all the corners
      at once, and <Code size="sm">--primary</Code> the ink.
    </p>
  );
}
