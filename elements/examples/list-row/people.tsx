import { ChevronRight, FileText } from "lucide-react";
import { Avatar } from "@/components/tailkits/ui/avatar";
import { Badge } from "@/components/tailkits/ui/badge";
import { Button } from "@/components/tailkits/ui/button";
import {
  List,
  ListRow,
  ListRowBody,
  ListRowText,
  ListRowTile,
  ListRowTitle,
} from "@/components/tailkits/ui/list-row";

export function ListRowPeople() {
  return (
    <List className="w-full max-w-md">
      <ListRow>
        <Avatar aria-hidden="true">EK</Avatar>
        <ListRowBody>
          <ListRowTitle>Elif Kaya</ListRowTitle>
          <ListRowText>Owner · joined March 2025</ListRowText>
        </ListRowBody>
        <Badge variant="ink" size="xs">
          Admin
        </Badge>
      </ListRow>
      <ListRow>
        <Avatar aria-hidden="true" tone={2}>
          MA
        </Avatar>
        <ListRowBody>
          <ListRowTitle>Mert Aydın</ListRowTitle>
          <ListRowText>Member · joined June 2026</ListRowText>
        </ListRowBody>
        <Button variant="secondary" size="sm" aria-label="Remove Mert Aydın">
          Remove
        </Button>
      </ListRow>
      <ListRow>
        <ListRowTile>
          <FileText />
        </ListRowTile>
        <ListRowBody>
          <ListRowTitle>Linden</ListRowTitle>
          <ListRowText>Agency template · Astro</ListRowText>
        </ListRowBody>
        <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-tk-faint" />
      </ListRow>
    </List>
  );
}
