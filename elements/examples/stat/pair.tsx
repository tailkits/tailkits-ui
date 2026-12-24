import { Stat, StatChange, StatLabel, StatValue } from "@/components/tailkits/ui/stat";

export function StatPair() {
  return (
    <div className="grid w-full max-w-md grid-cols-2 gap-3">
      <Stat>
        <StatLabel>Visitors</StatLabel>
        <StatValue>48,210</StatValue>
        <StatChange direction="up" value="12.4%" />
      </Stat>
      <Stat>
        <StatLabel>Refunds</StatLabel>
        <StatValue>1.8%</StatValue>
        <StatChange direction="down" value="0.3%" />
      </Stat>
    </div>
  );
}
