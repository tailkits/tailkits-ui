import { Skeleton } from "@/components/tailkits/ui/skeleton";

export function SkeletonRows() {
  return (
    <div role="status" className="grid w-full max-w-sm gap-4">
      <span className="sr-only">Loading</span>
      <div className="flex items-center gap-3">
        <Skeleton className="size-10 shrink-0 rounded-full" />
        <div className="grid flex-auto gap-2">
          <Skeleton className="h-3 w-[46%] rounded-md" />
          <Skeleton className="w-[72%]" />
        </div>
        <Skeleton className="h-6 w-14 shrink-0 rounded-full" />
      </div>
      <div className="flex items-center gap-3">
        <Skeleton className="size-10 shrink-0 rounded-full" />
        <div className="grid flex-auto gap-2">
          <Skeleton className="h-3 w-[38%] rounded-md" />
          <Skeleton className="w-3/5" />
        </div>
        <Skeleton className="h-6 w-14 shrink-0 rounded-full" />
      </div>
    </div>
  );
}
