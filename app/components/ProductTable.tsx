import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Product } from "../types/product";
import { Button } from "@/components/ui/button";

export default function ProductTable({
  products,
  onEdit,
}: {
  products: Product[];
  onEdit: (p: Product) => void;
}) {
  return (
    <div className="mt-4 overflow-x-auto">
      <Table className="table-fixed">
        <TableHeader>
          <TableRow className="bg-muted">
            <TableHead className="w-2/5 text-center">Name</TableHead>
            <TableHead className="w-1/5 text-center">Price</TableHead>
            <TableHead className="w-1/5 text-center">Category</TableHead>
            <TableHead className="w-1/5 text-center">Stock</TableHead>
            <TableHead className="w-1/5 text-center">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {products.map((p) => (
            <TableRow key={p.id} className="hover:bg-muted/50">
              <TableCell className="text-center truncate">{p.name}</TableCell>
              <TableCell className="text-center">₹{p.price}</TableCell>
              <TableCell className="text-center truncate">
                {p.category}
              </TableCell>
              <TableCell className="text-center">{p.stock ?? "-"}</TableCell>
              <TableCell className="text-center">
                <Button variant="link" size="sm" onClick={() => onEdit(p)}>
                  Edit
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
