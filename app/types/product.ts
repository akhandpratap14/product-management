export type Product = {
  id: number | string;
  name: string;
  price: number;
  category: string;
  stock?: number;
  description?: string;
  isActive: boolean;
};
