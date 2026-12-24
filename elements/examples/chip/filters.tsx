import { Chip } from "@/components/tailkits/ui/chip";

export function ChipFilters() {
  return (
    <fieldset className="flex flex-wrap gap-2">
      <legend className="sr-only">Category</legend>
      <Chip type="radio" name="chip-category" value="all" count={320} defaultChecked>
        All
      </Chip>
      <Chip type="radio" name="chip-category" value="templates" count={167}>
        Templates
      </Chip>
      <Chip type="radio" name="chip-category" value="components" count={59}>
        Components
      </Chip>
      <Chip type="radio" name="chip-category" value="boilerplates" count={16}>
        Boilerplates
      </Chip>
      <Chip type="radio" name="chip-category" value="design" count={35}>
        Design
      </Chip>
    </fieldset>
  );
}
