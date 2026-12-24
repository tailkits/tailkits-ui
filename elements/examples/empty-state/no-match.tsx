import { Search } from "lucide-react";
import { buttonVariants } from "@/components/tailkits/ui/button";
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateIcon,
  EmptyStateText,
  EmptyStateTitle,
} from "@/components/tailkits/ui/empty-state";

export function EmptyStateNoMatch() {
  return (
    <EmptyState variant="outline" className="w-full max-w-md">
      <EmptyStateIcon>
        <Search />
      </EmptyStateIcon>
      <EmptyStateTitle>Nothing matches “astra”</EmptyStateTitle>
      <EmptyStateText>Try a shorter word, or look in every category.</EmptyStateText>
      <EmptyStateActions>
        <a href="#" className={buttonVariants({ variant: "link", size: "sm" })}>
          Clear the search
        </a>
      </EmptyStateActions>
    </EmptyState>
  );
}
