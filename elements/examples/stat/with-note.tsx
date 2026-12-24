import { Stat, StatChange, StatLabel, StatValue } from "@/components/tailkits/ui/stat";

export function StatWithNote() {
  return (
    <Stat className="w-full max-w-[240px]">
      <StatLabel>Sections copied</StatLabel>
      <StatValue>9,604</StatValue>
      <StatChange direction="up" value="8.1%">
        since last month
      </StatChange>
    </Stat>
  );
}
