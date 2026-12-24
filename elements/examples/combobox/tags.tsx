import { TagsInput } from "@/components/tailkits/ui/combobox";
import { Hint, Label } from "@/components/tailkits/ui/field";

export function ComboboxTags() {
  return (
    <div className="grid w-full max-w-xs gap-1.5">
      <Label htmlFor="combobox-tags">Tags</Label>
      <TagsInput
        id="combobox-tags"
        name="tags"
        defaultValue={["Astro", "Tailwind v4"]}
        placeholder="Add a tag"
        aria-describedby="combobox-tags-hint"
      />
      <Hint id="combobox-tags-hint">Press Enter after each tag.</Hint>
    </div>
  );
}
