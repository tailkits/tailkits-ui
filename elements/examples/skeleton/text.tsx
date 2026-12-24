import { Skeleton } from "@/components/tailkits/ui/skeleton";

export function SkeletonText() {
  return (
    <div role="status" className="grid w-full max-w-sm gap-2.5">
      <span className="sr-only">Loading</span>
      <Skeleton className="h-5 w-1/2 rounded-md" />
      <Skeleton />
      <Skeleton />
      <Skeleton className="w-3/4" />
    </div>
  );
}
