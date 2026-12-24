import { Stat } from "@/components/tailkits/ui/stat";

export function StatRow() {
  return (
    <dl className="grid w-full max-w-2xl gap-3 sm:grid-cols-3">
      <Stat>
        <dt className="text-sm/5 font-medium text-muted-foreground">Sections</dt>
        <dd className="font-heading text-[40px] leading-none tracking-[-0.03em] text-foreground lining-nums">
          400
        </dd>
      </Stat>
      <Stat>
        <dt className="text-sm/5 font-medium text-muted-foreground">Categories</dt>
        <dd className="font-heading text-[40px] leading-none tracking-[-0.03em] text-foreground lining-nums">
          36
        </dd>
      </Stat>
      <Stat>
        <dt className="text-sm/5 font-medium text-muted-foreground">Free</dt>
        <dd className="font-heading text-[40px] leading-none tracking-[-0.03em] text-foreground lining-nums">
          58
        </dd>
      </Stat>
    </dl>
  );
}
