import { Label } from "@/components/tailkits/ui/field";
import {
  InputGroup,
  InputGroupInput,
  InputGroupReveal,
} from "@/components/tailkits/ui/input-group";

export function InputGroupPassword() {
  return (
    <div className="grid w-full max-w-sm gap-1.5">
      <Label htmlFor="group-password">Password</Label>
      <InputGroup>
        <InputGroupInput
          id="group-password"
          type="password"
          defaultValue="correct horse"
          autoComplete="new-password"
        />
        <InputGroupReveal />
      </InputGroup>
    </div>
  );
}
