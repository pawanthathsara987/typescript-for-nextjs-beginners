# Phase 03 – Lesson 07: Modules and Type Imports

[← Contents](README.md) · [Practical](../../practicals/phase-03/lesson-07-modular-product-management/README.md)

## Learning outcomes

- Organize TypeScript code into separate modules.
- Use named exports, default exports and type-only imports.
- Build a small modular product management application.
- Reuse generic response types and pricing utilities.

## 1. Modules කියන්නේ මොනවාද?

Project එක විශාල වන විට සියලු code එක file එකක ලිවීම අමාරුයි. එක් එක් වගකීම වෙනම file එකකට බෙදීමෙන් maintainability, readability සහ code reuse වැඩි වෙනවා. වෙනත් file එකක code භාවිත කිරීමට export සහ import යොදනවා.

## 2. Named exports

```typescript
// utils/priceCalculator.ts
export const calculateTotal = (price: number, quantity: number): number => {
    return price * quantity;
};

// main.ts (separate file)
import { calculateTotal } from "./utils/priceCalculator";
console.log(calculateTotal(1000, 2)); // 2000
```

Named export එක import කරන විට braces අවශ්‍යයි. එක් file එකක named exports කිහිපයක් තිබිය හැකියි.

## 3. Default export

```typescript
// config.ts
const config = { appName: "Product Manager", currency: "LKR" };
export default config;

// main.ts (separate file)
import config from "./config";
```

Default export එක import කරන විට braces අවශ්‍ය නැහැ. Module එකකට එක default export එකක් පමණයි. export { config } ලෙස ලිව්වොත් import { config } ලෙස ලියන්න.

## 4. Type-only imports/exports

```typescript
// types/product.ts
type Product = { id: number; name: string; price: number };
type ApiResponse<T> = { success: boolean; data: T; message: string };
export type { Product, ApiResponse };

// services/productService.ts (separate file)
import type { Product, ApiResponse } from "../types/product";
```

TypeScript types runtime JavaScript values නොවේ. import type භාවිත කළ විට type-only import එක emitted JavaScript එකෙන් ඉවත් වෙනවා. Functions/config වැනි runtime values සඳහා සාමාන්‍ය import භාවිත කරන්න.

## 5. Services සහ utilities

Product data ලබාගැනීම service එකක තබමු. Price calculations වෙනම utility එකක තබමු.

```typescript
const getProductById = (id: number): ApiResponse<Product | null> => {
    const product = products.find(p => p.id === id) ?? null;
    return {
        success: product !== null,
        data: product,
        message: product ? "Product fetched successfully" : "Product not found"
    };
};
```

මෙම code snippet එකේ products, Product සහ ApiResponse අදාළ modules තුළ define/import කළ යුතුයි. find() match එකක් නැති විට undefined return කරන නිසා ?? null යොදනවා. Consumer එක data null ද check කළ යුතුයි.

## 6. Discount calculation නිවැරදිව

```typescript
const calculateDiscount = (price: number, percentage: number): number => {
    return (price * percentage) / 100;
};
const calculateFinalPrice = (price: number, percentage: number): number => {
    return price - calculateDiscount(price, percentage);
};
```

Discount amount එක සහ discounted final price එක එකම දෙයක් නොවේ. Price 1000 සහ discount 10% නම් discount amount 100, final unit price 900. Items 2 සඳහා payable total 1800.

## Next.js connection

Next.js application එකක types/, services/, utils/ වගේ folders භාවිත කර responsibilities වෙන් කරන්න පුළුවන්. Product page එක service එකකින් data ගෙන calculations සඳහා utility එක භාවිත කරයි. Server-only database/service logic client component එකකට import නොකළ යුතුයි. මේ practical එක Node.js console application එකක්; Next.js හෝ React install කිරීම අවශ්‍ය නැහැ.

## Common mistakes & revision

- Named export එක default import කිරීම හෝ එහි ප්‍රතිවිරුද්ධය.
- Relative path එක වැරදීම (./ current folder; ../ parent folder).
- Type-only symbol එක runtime value එකක් ලෙස භාවිත කිරීම.
- find() result එක check නොකිරීම.
- Discount amount සහ final price පටලවා ගැනීම.
- getProductById සහ getProductResponse වැනි එකම logic එක duplicate කිරීම. අවශ්‍ය නම් එක function එක නැවත භාවිත කරන්න.

## Practical

[Modular Product Management](../../practicals/phase-03/lesson-07-modular-product-management/README.md). සියලු modules හදා main.ts එකෙන් එකට සම්බන්ධ කරන්න.

## MCQs

1. Which imports a named export? A. import config from "./config" B. import { calculateTotal } from "./utils/priceCalculator" C. import type { calculateTotal } from "./utils/priceCalculator"
2. Which imports a type only? A. import type { Product } from "./types/product" B. export default Product C. require(Product)
3. What should happen when find() has no match in this project? A. Assume a product exists B. Return data: null and success: false C. Return an empty string
4. Price 1000 and 10% discount. What is the discount amount? A. 900 B. 100 C. 1100

<details>
<summary>Answers</summary>

1. B — named export එක braces තුළ import කරනවා.
2. A — Product type එක runtime එකට emit වෙන්නේ නැහැ.
3. B — result එක නොමැති අවස්ථාව explicit ලෙස හසුරුවනවා.
4. B — 100 discount amount එක, 900 final price එක.

</details>

[← Contents](README.md) · [Previous lesson](lesson-06-advanced-object-types.md)
