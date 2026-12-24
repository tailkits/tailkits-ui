import {
  Pagination,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/tailkits/ui/pagination";

export function PaginationFirstPage() {
  return (
    <Pagination>
      <PaginationPrevious aria-disabled="true" />
      <PaginationLink href="#" aria-label="Page 1" current>
        1
      </PaginationLink>
      <PaginationLink href="#" aria-label="Page 2">
        2
      </PaginationLink>
      <PaginationLink href="#" aria-label="Page 3">
        3
      </PaginationLink>
      <PaginationNext href="#" />
    </Pagination>
  );
}
