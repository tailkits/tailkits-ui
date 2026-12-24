import { Progress } from "@/components/tailkits/ui/progress";

export function ProgressWithLabel() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <div className="flex justify-between gap-3 text-sm/5 font-medium">
        <span id="progress-installed" className="text-foreground">
          Sections installed
        </span>
        <span className="text-muted-foreground tabular-nums">64%</span>
      </div>
      <Progress value={64} aria-labelledby="progress-installed" />
    </div>
  );
}
