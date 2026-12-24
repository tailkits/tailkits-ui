import { AlignCenter, AlignLeft, AlignRight, Bold, Image, Link, List } from "lucide-react";
import {
  ToggleGroup,
  ToggleGroupItem,
  ToggleGroupSeparator,
} from "@/components/tailkits/ui/toggle-group";

export function ToggleGroupToolbar() {
  return (
    <ToggleGroup aria-label="Formatting">
      <ToggleGroupItem aria-label="Bold" defaultChecked>
        <Bold />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Link">
        <Link />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="List">
        <List />
      </ToggleGroupItem>
      <ToggleGroupSeparator />
      <ToggleGroupItem
        type="radio"
        name="toggle-align"
        value="left"
        aria-label="Left"
        defaultChecked
      >
        <AlignLeft />
      </ToggleGroupItem>
      <ToggleGroupItem type="radio" name="toggle-align" value="centre" aria-label="Centre">
        <AlignCenter />
      </ToggleGroupItem>
      <ToggleGroupItem type="radio" name="toggle-align" value="right" aria-label="Right">
        <AlignRight />
      </ToggleGroupItem>
      <ToggleGroupSeparator />
      <ToggleGroupItem aria-label="Picture">
        <Image />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
