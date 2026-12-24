import { Label } from "@/components/tailkits/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/tailkits/ui/input-group";

export function InputGroupSegment() {
  return (
    <div className="grid w-full max-w-sm gap-1.5">
      <Label htmlFor="group-handle">Profile address</Label>
      <InputGroup>
        <InputGroupAddon>tailkits.com/</InputGroupAddon>
        <InputGroupInput id="group-handle" placeholder="your-name" className="pl-1" />
      </InputGroup>
    </div>
  );
}
