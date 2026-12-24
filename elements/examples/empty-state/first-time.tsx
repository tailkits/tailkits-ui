import { Inbox } from "lucide-react";
import { Button } from "@/components/tailkits/ui/button";
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateIcon,
  EmptyStateText,
  EmptyStateTitle,
} from "@/components/tailkits/ui/empty-state";

export function EmptyStateFirstTime() {
  return (
    <EmptyState className="w-full max-w-md">
      <EmptyStateIcon>
        <Inbox />
      </EmptyStateIcon>
      <EmptyStateTitle>No submissions yet</EmptyStateTitle>
      <EmptyStateText>When someone sends a tool, it shows up here.</EmptyStateText>
      <EmptyStateActions>
        <Button size="sm">Submit a tool</Button>
        <Button variant="secondary" size="sm">
          Read the guide
        </Button>
      </EmptyStateActions>
    </EmptyState>
  );
}
