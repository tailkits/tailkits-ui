import { Search } from "lucide-react";
import { InputGroup, InputGroupInput, InputGroupText } from "@/components/tailkits/ui/input-group";
import { Kbd } from "@/components/tailkits/ui/kbd";

export function InputGroupSearch() {
  return (
    <InputGroup className="w-full max-w-sm">
      <InputGroupText>
        <Search aria-hidden="true" />
      </InputGroupText>
      <InputGroupInput type="search" aria-label="Search sections" placeholder="Search sections" />
      <Kbd className="-mr-1">⌘K</Kbd>
    </InputGroup>
  );
}
