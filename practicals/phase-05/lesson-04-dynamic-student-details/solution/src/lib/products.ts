export type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
};

export const products: Product[] = [
  { id: 1, name: "Laptop", price: 150000, category: "Electronics" },
  { id: 2, name: "Keyboard", price: 8500, category: "Accessories" },
  { id: 3, name: "Mouse", price: 3500, category: "Accessories" },
];
