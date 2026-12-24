import { Badge } from "@/components/tailkits/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/tailkits/ui/table";

export function TableWithBadges() {
  return (
    <div className="w-full max-w-2xl min-w-0">
      <Table label="Invoices">
        <caption className="sr-only">Invoices</caption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Invoice</TableHead>
            <TableHead scope="col">Date</TableHead>
            <TableHead scope="col">Status</TableHead>
            <TableHead scope="col" className="text-right">
              Amount
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableHead scope="row">INV-0042</TableHead>
            <TableCell>18 Dec 2026</TableCell>
            <TableCell>
              <Badge size="xs" variant="ink">
                Paid
              </Badge>
            </TableCell>
            <TableCell className="text-right tabular-nums">[PRICE]</TableCell>
          </TableRow>
          <TableRow>
            <TableHead scope="row">INV-0041</TableHead>
            <TableCell>18 Nov 2026</TableCell>
            <TableCell>
              <Badge size="xs" variant="accent">
                Due
              </Badge>
            </TableCell>
            <TableCell className="text-right tabular-nums">[PRICE]</TableCell>
          </TableRow>
          <TableRow>
            <TableHead scope="row">INV-0040</TableHead>
            <TableCell>18 Oct 2026</TableCell>
            <TableCell>
              <Badge size="xs" variant="muted">
                Refunded
              </Badge>
            </TableCell>
            <TableCell className="text-right tabular-nums">[PRICE]</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
