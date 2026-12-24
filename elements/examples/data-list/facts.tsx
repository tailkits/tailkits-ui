import { Badge } from "@/components/tailkits/ui/badge";
import {
  DataList,
  DataListItem,
  DataListLabel,
  DataListValue,
} from "@/components/tailkits/ui/data-list";

export function DataListFacts() {
  return (
    <DataList className="w-full max-w-xs">
      <DataListItem>
        <DataListLabel>Framework</DataListLabel>
        <DataListValue>Astro 5</DataListValue>
      </DataListItem>
      <DataListItem>
        <DataListLabel>Styling</DataListLabel>
        <DataListValue>Tailwind v4</DataListValue>
      </DataListItem>
      <DataListItem>
        <DataListLabel>Pages</DataListLabel>
        <DataListValue>12</DataListValue>
      </DataListItem>
      <DataListItem>
        <DataListLabel>Licence</DataListLabel>
        <DataListValue>Commercial</DataListValue>
      </DataListItem>
      <DataListItem>
        <DataListLabel>Version</DataListLabel>
        <DataListValue>
          <Badge size="xs">v2.4</Badge>
        </DataListValue>
      </DataListItem>
      <DataListItem>
        <DataListLabel>Updated</DataListLabel>
        <DataListValue>18 Dec 2026</DataListValue>
      </DataListItem>
    </DataList>
  );
}
