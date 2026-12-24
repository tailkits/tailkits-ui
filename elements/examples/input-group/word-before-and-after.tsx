import { Hint, Label } from "@/components/tailkits/ui/field";
import { InputGroup, InputGroupInput, InputGroupText } from "@/components/tailkits/ui/input-group";

export function InputGroupWordBeforeAndAfter() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <div className="grid gap-1.5">
        <Label htmlFor="group-site">Website</Label>
        <InputGroup>
          <InputGroupText className="-mr-1.5">https://</InputGroupText>
          <InputGroupInput id="group-site" placeholder="lumenui.dev" />
        </InputGroup>
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="group-price">Price</Label>
        <InputGroup>
          <InputGroupInput
            id="group-price"
            inputMode="decimal"
            defaultValue="49"
            aria-describedby="group-price-hint"
          />
          <InputGroupText>USD</InputGroupText>
        </InputGroup>
        <Hint id="group-price-hint">Without tax.</Hint>
      </div>
    </div>
  );
}
