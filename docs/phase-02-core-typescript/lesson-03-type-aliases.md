# Lesson 03 – Type Aliases

### 1. Reusable names
```ts
type ProductName = string;
type ProductPrice = number;
```
A type alias gives a reusable name to a type; it does not create a runtime value.

### 2. Object alias
```ts
type Product = {
    id: number;
    name: string;
    price: number;
    inStock: boolean;
};
```

### 3. Union alias
```ts
type ProductState = "Available" | "OutOfStock" | "Discontinued";
```

### 4. Array and function aliases
```ts
type ProductList = Product[];
type PriceCalculator = (price: number, discount: number) => number;
```

### Next.js connection
Keep shared types in files such as `src/types/product.ts` and import them with `import type { Product } from "@/types/product";`.
