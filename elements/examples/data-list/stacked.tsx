import { DataList, DataListLabel, DataListValue } from "@/components/tailkits/ui/data-list";

export function DataListStacked() {
  return (
    <DataList className="grid w-full max-w-md grid-cols-2 gap-x-6 gap-y-4">
      <div className="grid gap-0.5">
        <DataListLabel>Plan</DataListLabel>
        <DataListValue className="text-left">Solo, yearly</DataListValue>
      </div>
      <div className="grid gap-0.5">
        <DataListLabel>Renews</DataListLabel>
        <DataListValue className="text-left">7 Dec 2027</DataListValue>
      </div>
      <div className="grid gap-0.5">
        <DataListLabel>Seats</DataListLabel>
        <DataListValue className="text-left">1 of 1</DataListValue>
      </div>
      <div className="grid gap-0.5">
        <DataListLabel>Token</DataListLabel>
        <DataListValue className="text-left">Made 3 Dec 2026</DataListValue>
      </div>
    </DataList>
  );
}
