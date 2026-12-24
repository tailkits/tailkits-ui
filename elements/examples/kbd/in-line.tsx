import { Kbd } from "@/components/tailkits/ui/kbd";

export function KbdInLine() {
  return (
    <p className="flex flex-wrap items-center gap-1.5 text-sm/5 text-muted-foreground">
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
      to search
    </p>
  );
}
