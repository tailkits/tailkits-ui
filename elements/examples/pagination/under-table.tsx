import { buttonVariants } from "@/components/tailkits/ui/button";
import { Pagination } from "@/components/tailkits/ui/pagination";

export function PaginationUnderTable() {
  return (
    <div className="flex w-full max-w-xl flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
      <p className="text-sm/5 text-muted-foreground">Showing 21 to 40 of 320</p>
      <Pagination aria-label="Pages of the table" className="gap-2">
        <a href="#" className={buttonVariants({ variant: "secondary", size: "sm" })}>
          Previous
        </a>
        <a href="#" className={buttonVariants({ variant: "secondary", size: "sm" })}>
          Next
        </a>
      </Pagination>
    </div>
  );
}
