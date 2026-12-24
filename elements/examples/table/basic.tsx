import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/tailkits/ui/table";

export function TableBasic() {
  return (
    <div className="w-full max-w-2xl min-w-0">
      <Table label="Sizes of the parts">
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Part</TableHead>
            <TableHead scope="col">Size</TableHead>
            <TableHead scope="col">Corners</TableHead>
            <TableHead scope="col" className="text-right">
              In the sections
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableHead scope="row">Button</TableHead>
            <TableCell>40 and 36px</TableCell>
            <TableCell>10px</TableCell>
            <TableCell className="text-right tabular-nums">560</TableCell>
          </TableRow>
          <TableRow>
            <TableHead scope="row">Field</TableHead>
            <TableCell>40px</TableCell>
            <TableCell>10px</TableCell>
            <TableCell className="text-right tabular-nums">111</TableCell>
          </TableRow>
          <TableRow>
            <TableHead scope="row">Pill and badge</TableHead>
            <TableCell>28, 24 and 20px</TableCell>
            <TableCell>Full</TableCell>
            <TableCell className="text-right tabular-nums">512</TableCell>
          </TableRow>
          <TableRow>
            <TableHead scope="row">Card</TableHead>
            <TableCell>20px inside</TableCell>
            <TableCell>18px</TableCell>
            <TableCell className="text-right tabular-nums">292</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
