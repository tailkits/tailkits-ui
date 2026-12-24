import { CircleAlert } from "lucide-react";
import { Button } from "@/components/tailkits/ui/button";
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateIcon,
  EmptyStateText,
  EmptyStateTitle,
} from "@/components/tailkits/ui/empty-state";

export function EmptyStateDidNotLoad() {
  return (
    <EmptyState variant="outline" className="w-full max-w-md">
      <EmptyStateIcon>
        <CircleAlert />
      </EmptyStateIcon>
      <EmptyStateTitle>This list did not load</EmptyStateTitle>
      <EmptyStateText>The connection dropped. Nothing is lost.</EmptyStateText>
      <EmptyStateActions>
        <Button variant="secondary" size="sm">
          Try again
        </Button>
      </EmptyStateActions>
    </EmptyState>
  );
}
