import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/tailkits/ui/button";
import { Checkbox, CheckboxLabel } from "@/components/tailkits/ui/checkbox";
import {
  Drawer,
  DrawerActions,
  DrawerBody,
  DrawerHeader,
  DrawerTitle,
} from "@/components/tailkits/ui/drawer";
import { Fieldset, Legend } from "@/components/tailkits/ui/fieldset";
import { Slider } from "@/components/tailkits/ui/slider";

export function DrawerFilters() {
  return (
    <>
      <Button variant="secondary" data-opens="drawer-filters">
        <SlidersHorizontal />
        Filters
      </Button>
      <Drawer id="drawer-filters">
        <DrawerHeader>
          <DrawerTitle>Filters</DrawerTitle>
        </DrawerHeader>
        <DrawerBody>
          <Fieldset className="gap-2.5">
            <Legend className="mb-2.5 text-sm/5 font-medium text-muted-foreground">Category</Legend>
            <CheckboxLabel>
              <Checkbox name="category" value="templates" defaultChecked />
              Templates
            </CheckboxLabel>
            <CheckboxLabel>
              <Checkbox name="category" value="components" defaultChecked />
              Components
            </CheckboxLabel>
            <CheckboxLabel>
              <Checkbox name="category" value="boilerplates" />
              Boilerplates
            </CheckboxLabel>
          </Fieldset>
          <div className="grid gap-2">
            <div className="flex justify-between gap-3 text-sm/5 font-medium">
              <label htmlFor="drawer-pages" className="text-foreground">
                Pages
              </label>
              <output
                id="drawer-pages-value"
                htmlFor="drawer-pages"
                className="text-muted-foreground tabular-nums"
              >
                8 or more
              </output>
            </div>
            <Slider
              id="drawer-pages"
              name="pages"
              min={0}
              max={20}
              defaultValue={8}
              output="drawer-pages-value"
              format="{0} or more"
            />
          </div>
        </DrawerBody>
        <DrawerActions>
          <Button variant="secondary" data-closes="clear">
            Clear
          </Button>
          <Button className="flex-auto" data-closes="show">
            Show 42 results
          </Button>
        </DrawerActions>
      </Drawer>
    </>
  );
}
