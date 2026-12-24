import { Button } from "@/components/tailkits/ui/button";
import { Label } from "@/components/tailkits/ui/field";
import { Input } from "@/components/tailkits/ui/input";

export function InputGroupFieldAndButton() {
  return (
    <div className="grid w-full max-w-sm gap-1.5">
      <Label htmlFor="group-email">Email</Label>
      <div className="flex gap-2">
        <Input id="group-email" type="email" placeholder="you@company.com" className="flex-auto" />
        <Button>Subscribe</Button>
      </div>
    </div>
  );
}
