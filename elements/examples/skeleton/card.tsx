import { Skeleton } from "@/components/tailkits/ui/skeleton";

export function SkeletonCard() {
  return (
    <div
      role="status"
      className="grid w-full max-w-[280px] gap-3 rounded-[calc(var(--radius)*1.8)] bg-card p-2 shadow-[inset_0_0_0_1px_var(--border)]"
    >
      <span className="sr-only">Loading</span>
      <Skeleton className="h-24 rounded-xl" />
      <div className="grid gap-2 px-2 pt-1 pb-2.5">
        <Skeleton className="h-3 w-[62%] rounded-md" />
        <Skeleton className="w-[88%]" />
        <Skeleton className="w-2/5" />
      </div>
    </div>
  );
}
