import { Product } from "../types/product";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((p) => (
        <Card key={p.id} className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg truncate">{p.name}</CardTitle>
            <CardDescription>{p.category}</CardDescription>
          </CardHeader>

          <CardContent>
            {/* Price */}
            <p className="text-xl font-bold text-indigo-600">₹{p.price}</p>

            {/* Divider */}
            <div className="my-3 h-px bg-border" />

            {/* Stock */}
            <p className="text-sm text-muted-foreground">
              Stock:{" "}
              <span
                className={
                  p.stock && p.stock > 0
                    ? "font-medium text-green-600"
                    : "font-medium text-red-600"
                }
              >
                {p.stock ?? "-"}
              </span>
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
