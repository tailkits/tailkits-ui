import { CalendarDays, LayoutGrid, Rows3 } from "lucide-react";
import { Tab, TabList, TabPanel, Tabs } from "@/components/tailkits/ui/tabs";

export function TabsWithIcons() {
  return (
    <Tabs id="tabs-view" defaultValue="board" className="w-full max-w-md">
      <TabList aria-label="View">
        <Tab value="list">
          <Rows3 />
          List
        </Tab>
        <Tab value="board">
          <LayoutGrid />
          Board
        </Tab>
        <Tab value="calendar">
          <CalendarDays />
          Calendar
        </Tab>
        <Tab value="archive" disabled>
          Archive
        </Tab>
      </TabList>
      <TabPanel value="list" className="text-sm/5 text-muted-foreground">
        Every task in one list, newest first.
      </TabPanel>
      <TabPanel value="board" className="text-sm/5 text-muted-foreground">
        Tasks in columns: to do, doing, done.
      </TabPanel>
      <TabPanel value="calendar" className="text-sm/5 text-muted-foreground">
        Tasks on the days they are due.
      </TabPanel>
      <TabPanel value="archive" className="text-sm/5 text-muted-foreground">
        What is finished.
      </TabPanel>
    </Tabs>
  );
}
