import { Button } from "@/components/tailkits/ui/button";
import { Separator } from "@/components/tailkits/ui/separator";

export function SeparatorWithWord() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <Button variant="secondary" className="w-full">
        Continue with GitHub
      </Button>
      <Separator>or</Separator>
      <Button className="w-full">Continue with email</Button>
    </div>
  );
}
