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

export function DrawerShownOpen() {
  return (
    <div className="flex min-h-88 w-full max-w-xl items-stretch justify-end rounded-[calc(var(--radius)*1.4)] bg-black/70 p-2">
      <Drawer id="drawer-open" open inert className="static m-0 h-auto w-full max-w-80">
        <DrawerHeader>
          <DrawerTitle>Filters</DrawerTitle>
        </DrawerHeader>
        <DrawerBody>
          <Fieldset className="gap-2.5">
            <Legend className="mb-2.5 text-sm/5 font-medium text-muted-foreground">Category</Legend>
            <CheckboxLabel>
              <Checkbox defaultChecked />
              Templates
            </CheckboxLabel>
            <CheckboxLabel>
              <Checkbox defaultChecked />
              Components
            </CheckboxLabel>
            <CheckboxLabel>
              <Checkbox />
              Boilerplates
            </CheckboxLabel>
          </Fieldset>
        </DrawerBody>
        <DrawerActions>
          <Button variant="secondary">Clear</Button>
          <Button className="flex-auto">Show 42 results</Button>
        </DrawerActions>
      </Drawer>
    </div>
  );
}
