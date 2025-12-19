"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { v4 as uuidv4 } from "uuid";

import { Product } from "../types/product";
import { ProductFormValues, productSchema } from "../zod/product.schema";

/* shadcn */
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

type Props = {
  initialData?: Product | null;
  onSubmit: (product: Product) => void;
  onCancel: () => void;
};

export default function ProductForm({
  initialData,
  onSubmit,
  onCancel,
}: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: initialData?.name ?? "",
      price: initialData?.price ?? 0,
      category: initialData?.category ?? "",
      stock: initialData?.stock,
      description: initialData?.description ?? "",
      isActive: initialData?.isActive ?? true,
    },
  });

  const submitHandler = (data: ProductFormValues) => {
    const product: Product = {
      id: initialData?.id ?? uuidv4(),
      ...data,
    };

    onSubmit(product);
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="space-y-5">
      {/* Name */}
      <div className="space-y-1.5">
        <Label htmlFor="name">Name *</Label>
        <Input
          id="name"
          {...register("name")}
          className="focus-visible:ring-2 focus-visible:ring-indigo-500"
        />
        {errors.name && (
          <p className="text-sm text-red-500">{errors.name.message}</p>
        )}
      </div>

      {/* Price */}
      <div className="space-y-1.5">
        <Label htmlFor="price">Price *</Label>
        <Input
          id="price"
          type="number"
          {...register("price", { valueAsNumber: true })}
          className="focus-visible:ring-2 focus-visible:ring-indigo-500"
        />
        {errors.price && (
          <p className="text-sm text-red-500">{errors.price.message}</p>
        )}
      </div>

      {/* Category */}
      <div className="space-y-1.5">
        <Label htmlFor="category">Category *</Label>
        <Input
          id="category"
          {...register("category")}
          className="focus-visible:ring-2 focus-visible:ring-indigo-500"
        />
        {errors.category && (
          <p className="text-sm text-red-500">{errors.category.message}</p>
        )}
      </div>

      {/* Stock */}
      <div className="space-y-1.5">
        <Label htmlFor="stock">Stock</Label>
        <Input
          id="stock"
          type="number"
          {...register("stock", { valueAsNumber: true })}
          className="focus-visible:ring-2 focus-visible:ring-indigo-500"
        />
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          {...register("description")}
          className="focus-visible:ring-2 focus-visible:ring-indigo-500"
        />
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  );
}
