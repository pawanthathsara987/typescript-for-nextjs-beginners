# Lesson 07 – Modular Product Management

[← Practicals](../README.md) · [Theory](../../../docs/phase-03-real-projects/lesson-07-modules-type-imports.md)

## Folder structure

```text
lesson-07-modular-product-management/
├── README.md
├── expected-output.txt
├── starter/
│   ├── config.ts
│   ├── main.ts
│   ├── types/product.ts
│   ├── utils/priceCalculator.ts
│   └── services/productService.ts
└── solution/
    ├── config.ts
    ├── main.ts
    ├── types/product.ts
    ├── utils/priceCalculator.ts
    └── services/productService.ts
```

ඔබගේ පුද්ගලික practice project එක `practice/phase-03/product-management/` යටතේ මේ structure එකෙන් හදා ගත හැකියි. GitHub teaching copies සඳහා starter/solution folders වෙනම තබා තිබෙනවා.

## Step 1 – types/product.ts

Product (id, name, price, category, inStock) සහ generic ApiResponse<T> (success, data, message) types සාදන්න. export type මගින් දෙක export කරන්න.

## Step 2 – config.ts

appName "Product Manager", version "1.0.0", currency "LKR", discount 10 සකසන්න. Default export එකක් ලබාදෙන්න.

## Step 3 – utils/priceCalculator.ts

- calculateTotal(price, quantity): price × quantity.
- calculateDiscount(price, percentage): price × percentage / 100 (discount amount).
- calculateFinalPrice(price, percentage): price − discount amount.

Functions තුනම named exports ලෙස තබන්න. Sample 1000, 10% සඳහා 100 discount සහ 900 final price ලැබිය යුතුයි.

## Step 4 – services/productService.ts

Sample data:

| id | name | price | category | inStock |
| --- | --- | --- | --- | --- |
| 1 | Laptop | 1000 | Electronics | true |
| 2 | Book | 20 | Education | false |
| 3 | Smartphone | 500 | Electronics | true |

- getAllProducts(): ApiResponse<Product[]>.
- getProductById(id): ApiResponse<Product | null>. Match නැති විට success false, data null, message "Product not found".
- getAvailableProducts(): ApiResponse<Product[]> — inStock true products පමණයි.

Original getProductResponse function එකේ logic එක getProductById සමඟ එකම නිසා duplicate code එක ඉවත් කර getProductById නැවත භාවිත කරනවා. Caller එක result.data null ද check කරන්න.

## Step 5 – main.ts

1. config එක default import කරන්න; Product type එක import type කරන්න; services සහ utilities named imports ලෙස ගන්න.
2. App name, version, currency, discount print කරන්න.
3. සියලු products print කරන්න.
4. ID 2 සහ නොපවතින ID 99 lookup කරන්න.
5. Available products list එක print කරන්න.
6. Response success, message සහ count පෙන්වන්න.
7. Laptop 2ක් සඳහා subtotal, unit discount, final unit price, payable total ගණනය කරන්න.

## Compile and run (repository root)

```bash
npx tsc -p practicals/phase-03/tsconfig.json
node dist/practicals/phase-03/lesson-07-modular-product-management/starter/main.js
# Reference solution:
node dist/practicals/phase-03/lesson-07-modular-product-management/solution/main.js
```

Starter එකේ TODO functions compile වුවත් output සම්පූර්ණ නැහැ. ඔබම ලියා expected-output.txt සමඟ check කරන්න. Solution එකේ data in-memory demo array එකක්; database හෝ live API එකක් නොවේ.
