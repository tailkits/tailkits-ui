import { Steps } from "@/components/tailkits/ui/steps";

export function StepsWithTitle() {
  return (
    <div className="grid gap-3">
      <Steps count={3} current={3} />
      <p className="text-sm/5 text-muted-foreground">
        <span className="font-medium text-foreground">Step 3 of 3.</span> Choose a new password.
      </p>
    </div>
  );
}
