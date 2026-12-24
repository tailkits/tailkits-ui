import { Search } from "lucide-react";
import { Combobox } from "@/components/tailkits/ui/combobox";
import { Label } from "@/components/tailkits/ui/field";

export function ComboboxShownOpen() {
  return (
    <div className="grid w-full max-w-xs gap-1.5 pb-40">
      <Label htmlFor="combobox-open">Framework</Label>
      <Combobox
        id="combobox-open"
        icon={<Search aria-hidden="true" />}
        defaultValue="react"
        listLabel="Frameworks"
        open
        options={[
          { value: "react", label: "React" },
          { value: "remix", label: "Remix" },
          { value: "preact", label: "Preact" },
        ]}
      />
    </div>
  );
}
