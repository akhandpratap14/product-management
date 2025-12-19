import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(1, "Name is required"),
  price: z.number().positive("Price must be greater than 0"),
  category: z.string().min(1, "Category is required"),
  stock: z.number().nonnegative().optional(),
  description: z.string().optional(),
  isActive: z.boolean(),
});

export type ProductFormValues = z.infer<typeof productSchema>;
