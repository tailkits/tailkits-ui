import { ChevronDown, LayoutGrid, ListFilter, Rows3 } from "lucide-react";
import { Button } from "@/components/tailkits/ui/button";
import { Menu, MenuGroup, MenuItem, MenuSeparator } from "@/components/tailkits/ui/menu";

export function MenuWithChoices() {
  return (
    <>
      <Button variant="secondary" popoverTarget="menu-view" aria-haspopup="menu">
        <ListFilter />
        View
        <ChevronDown />
      </Button>
      <Menu id="menu-view" className="w-49">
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
        <MenuSeparator />
        <MenuItem type="checkbox" checked>
          Show free only
        </MenuItem>
      </Menu>
    </>
  );
}
