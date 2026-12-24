import { ChevronLeft, ChevronRight } from "lucide-react";
import { buttonVariants } from "@/components/tailkits/ui/button";
import { Pagination } from "@/components/tailkits/ui/pagination";

export function PaginationShort() {
  return (
    <Pagination aria-label="Pages, short" className="gap-3">
      <a
        href="#"
        aria-label="Page before"
        className={buttonVariants({
          variant: "secondary",
          size: "icon-sm",
          className: "rounded-full",
        })}
      >
        <ChevronLeft />
      </a>
      <span className="text-sm/5 font-medium text-muted-foreground tabular-nums">Page 3 of 12</span>
      <a
        href="#"
        aria-label="Page after"
        className={buttonVariants({
          variant: "secondary",
          size: "icon-sm",
          className: "rounded-full",
        })}
      >
        <ChevronRight />
      </a>
    </Pagination>
  );
}
