import { Search } from "lucide-react";
import { Combobox } from "@/components/tailkits/ui/combobox";
import { Label } from "@/components/tailkits/ui/field";

export function ComboboxFramework() {
  return (
    <div className="grid w-full max-w-xs gap-1.5">
      <Label htmlFor="combobox-framework">Framework</Label>
      <Combobox
        id="combobox-framework"
        name="framework"
        icon={<Search aria-hidden="true" />}
        placeholder="Search a framework"
        defaultValue="react"
        listLabel="Frameworks"
        options={[
          { value: "astro", label: "Astro" },
          { value: "next", label: "Next.js" },
          { value: "nuxt", label: "Nuxt" },
          { value: "preact", label: "Preact" },
          { value: "react", label: "React" },
          { value: "remix", label: "Remix" },
          { value: "svelte", label: "SvelteKit" },
        ]}
      />
    </div>
  );
}
