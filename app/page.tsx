"use client";

import { useMemo, useState } from "react";
import { productsData } from "./data/products";
import { Product } from "./types/product";
import { useDebounce } from "./hooks/useDebounce";

import ViewToggle from "./components/ViewToggle";
import ProductTable from "./components/ProductTable";
import ProductGrid from "./components/ProductGrid";
import Pagination from "./components/Pagination";
import ProductForm from "./components/ProductForm";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const PAGE_SIZE = 8;

export default function Home() {
  const [products, setProducts] = useState<Product[]>(productsData);
  const [view, setView] = useState<"table" | "grid">("table");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);

  const debouncedSearch = useDebounce(search, 500);

  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [products, debouncedSearch]);

  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredProducts.slice(start, start + PAGE_SIZE);
  }, [filteredProducts, page]);

  const handleSave = (product: Product) => {
    setProducts((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.map((p) => (p.id === product.id ? product : p));
      }
      return [product, ...prev];
    });

    setShowForm(false);
    setEditingProduct(null);
  };

  return (
    <main className="mx-auto max-w-7xl px-6 py-8">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">
          Product Management
        </h1>

        <div className="flex gap-3">
          {/* Search */}
          <Input
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full sm:w-72"
          />

          {/* Add Product */}
          <Button
            onClick={() => {
              setEditingProduct(null);
              setShowForm(true);
            }}
          >
            + Add Product
          </Button>
        </div>
      </div>

      <ViewToggle view={view} onChange={setView} />

      <div className="mt-4">
        {view === "table" ? (
          <ProductTable
            products={paginatedProducts}
            onEdit={(product) => {
              setEditingProduct(product);
              setShowForm(true);
            }}
          />
        ) : (
          <ProductGrid products={paginatedProducts} />
        )}
      </div>

      <Pagination
        current={page}
        total={filteredProducts.length}
        pageSize={PAGE_SIZE}
        onChange={setPage}
      />

      {/* shadcn Dialog */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingProduct ? "Edit Product" : "Add Product"}
            </DialogTitle>
          </DialogHeader>

          <ProductForm
            key={editingProduct?.id ?? "new"}
            initialData={editingProduct}
            onSubmit={handleSave}
            onCancel={() => {
              setShowForm(false);
              setEditingProduct(null);
            }}
          />
        </DialogContent>
      </Dialog>
    </main>
  );
}
