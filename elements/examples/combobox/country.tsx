import { Combobox } from "@/components/tailkits/ui/combobox";
import { Hint, Label } from "@/components/tailkits/ui/field";

export function ComboboxCountry() {
  return (
    <div className="grid w-full max-w-xs gap-1.5">
      <Label htmlFor="combobox-country">Country</Label>
      <Combobox
        id="combobox-country"
        name="country"
        placeholder="Choose a country"
        listLabel="Countries"
        aria-describedby="combobox-country-hint"
        options={[
          "Brazil",
          "Canada",
          "Germany",
          "Japan",
          "Netherlands",
          "Spain",
          "Türkiye",
          "United Kingdom",
          "United States",
        ]}
      />
      <Hint id="combobox-country-hint">
        Type a few letters, or open the list with the arrow keys.
      </Hint>
    </div>
  );
}
