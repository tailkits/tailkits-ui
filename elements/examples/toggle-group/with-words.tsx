import { ToggleGroup, ToggleGroupItem } from "@/components/tailkits/ui/toggle-group";

export function ToggleGroupWithWords() {
  return (
    <ToggleGroup aria-label="Show">
      <ToggleGroupItem defaultChecked>Free</ToggleGroupItem>
      <ToggleGroupItem defaultChecked>Pro</ToggleGroupItem>
      <ToggleGroupItem>New</ToggleGroupItem>
      <ToggleGroupItem disabled>Archived</ToggleGroupItem>
    </ToggleGroup>
  );
}
