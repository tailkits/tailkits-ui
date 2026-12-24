import { Tab, TabList, TabPanel, Tabs } from "@/components/tailkits/ui/tabs";

export function TabsWithPanels() {
  return (
    <Tabs id="tabs-code" defaultValue="preview" className="w-full max-w-md">
      <TabList aria-label="What to show">
        <Tab value="preview">Preview</Tab>
        <Tab value="html">HTML</Tab>
        <Tab value="react">React</Tab>
      </TabList>
      <TabPanel value="preview" className="text-sm/5 text-muted-foreground">
        The part as a visitor sees it, in light and in dark.
      </TabPanel>
      <TabPanel value="html" className="text-sm/5 text-muted-foreground">
        Plain HTML with Tailwind classes, ready to paste.
      </TabPanel>
      <TabPanel value="react" className="text-sm/5 text-muted-foreground">
        The same part as a file in your project.
      </TabPanel>
    </Tabs>
  );
}
