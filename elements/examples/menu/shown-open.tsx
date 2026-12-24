import { Copy, LayoutGrid, Pencil, Rows3, Share, Trash2 } from "lucide-react";
import {
  Menu,
  MenuGroup,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
} from "@/components/tailkits/ui/menu";

export function MenuShownOpen() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-5">
      <Menu id="menu-open-options" open aria-label="Options" className="w-53">
        <MenuItem>
          <Pencil />
          Edit
          <MenuShortcut>⌘E</MenuShortcut>
        </MenuItem>
        <MenuItem className="bg-foreground/7 text-foreground">
          <Copy />
          Duplicate
          <MenuShortcut>⌘D</MenuShortcut>
        </MenuItem>
        <MenuItem>
          <Share />
          Share
        </MenuItem>
        <MenuSeparator />
        <MenuItem variant="danger">
          <Trash2 />
          Delete
        </MenuItem>
      </Menu>
      <Menu id="menu-open-view" open aria-label="View" className="w-49">
        <MenuGroup label="Show as">
          <MenuItem type="radio" checked>
            <LayoutGrid />
            Grid
          </MenuItem>
          <MenuItem type="radio">
            <Rows3 />
            Rows
          </MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup label="Sort by">
          <MenuItem type="radio" checked>
            Newest
          </MenuItem>
          <MenuItem type="radio">Most used</MenuItem>
          <MenuItem type="radio" disabled>
            Price
          </MenuItem>
        </MenuGroup>
      </Menu>
    </div>
  );
}
