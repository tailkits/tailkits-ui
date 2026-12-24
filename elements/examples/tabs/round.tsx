import { Tab, TabList, TabPanel, Tabs } from "@/components/tailkits/ui/tabs";

export function TabsRound() {
  return (
    <Tabs
      id="tabs-billing"
      defaultValue="yearly"
      className="w-full max-w-md justify-items-center text-center"
    >
      <TabList variant="round" aria-label="Billing period" className="justify-self-center">
        <Tab value="monthly">Monthly</Tab>
        <Tab value="yearly">Yearly</Tab>
      </TabList>
      <TabPanel value="monthly" className="text-sm/5 text-muted-foreground">
        [PRICE] a month, cancel at any time.
      </TabPanel>
      <TabPanel value="yearly" className="text-sm/5 text-muted-foreground">
        [PRICE] a year: two months free.
      </TabPanel>
    </Tabs>
  );
}
