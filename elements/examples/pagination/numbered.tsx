import {
  Pagination,
  PaginationGap,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/tailkits/ui/pagination";

export function PaginationNumbered() {
  return (
    <Pagination>
      <PaginationPrevious href="#" />
      <PaginationLink href="#" aria-label="Page 1">
        1
      </PaginationLink>
      <PaginationLink href="#" aria-label="Page 2">
        2
      </PaginationLink>
      <PaginationLink href="#" aria-label="Page 3" current>
        3
      </PaginationLink>
      <PaginationLink href="#" aria-label="Page 4">
        4
      </PaginationLink>
      <PaginationGap />
      <PaginationLink href="#" aria-label="Page 12">
        12
      </PaginationLink>
      <PaginationNext href="#" />
    </Pagination>
  );
}
