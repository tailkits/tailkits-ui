import { Progress } from "@/components/tailkits/ui/progress";

export function ProgressThin() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Progress value={20} className="h-1" aria-label="Step 1 of 5" />
      <Progress value={60} className="h-1" aria-label="Step 3 of 5" />
      <Progress value={100} className="h-1" aria-label="Step 5 of 5" />
    </div>
  );
}
