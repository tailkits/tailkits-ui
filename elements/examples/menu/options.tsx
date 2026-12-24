import { ChevronDown, Copy, Pencil, Share, Trash2 } from "lucide-react";
import { Button } from "@/components/tailkits/ui/button";
import { Menu, MenuItem, MenuSeparator, MenuShortcut } from "@/components/tailkits/ui/menu";

export function MenuOptions() {
  return (
    <>
      <Button variant="secondary" popoverTarget="menu-options" aria-haspopup="menu">
        Options
        <ChevronDown />
      </Button>
      <Menu id="menu-options" className="w-53">
        <MenuItem>
          <Pencil />
          Edit
          <MenuShortcut>⌘E</MenuShortcut>
        </MenuItem>
        <MenuItem>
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
    </>
  );
}
