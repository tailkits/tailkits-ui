import { Button } from "@/components/tailkits/ui/button";

export function ButtonFullWidth() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Button className="w-full">Create account</Button>
      <Button variant="secondary" className="w-full">
        Sign in instead
      </Button>
    </div>
  );
}
