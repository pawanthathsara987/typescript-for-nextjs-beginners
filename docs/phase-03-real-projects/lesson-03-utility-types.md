# Phase 03 – Lesson 03: Utility Types

[← Contents](README.md) · [Practical](../../practicals/phase-03/lesson-03-utility-types/README.md)

## Learning outcomes

- Apply Partial, Required, Pick, Omit, Readonly and Record.
- Reuse existing model types.
- Distinguish compile-time types and runtime values.

## 1. Utility Types

පවතින type එකකින් අලුත් type එකක් සකස් කිරීමට TypeScript ලබාදෙන built-in helpers Utility Types ලෙස හඳුන්වනවා. එකම fields නැවත නැවත ලිවීම අවශ්‍ය නැහැ.

```typescript
type Product = {
    id: number;
    name: string;
    price: number;
    description: string;
    category: string;
};
```

## 2. Partial සහ Required

```typescript
type UpdateProduct = Partial<Product>;
const update: UpdateProduct = { price: 125000 };

type User = { id: number; name: string; email?: string; phone?: string };
type CompleteUser = Required<User>;
```

Partial සියලු properties optional කරනවා. Required optional සලකුණ ඉවත් කරනවා. Update form එකක වෙනස් කළ fields පමණක් යැවීමට Partial වැදගත්.

## 3. Pick සහ Omit

```typescript
type ProductSummary = Pick<Product, "id" | "name" | "price">;
type CreateProduct = Omit<Product, "id">;
```

Pick: තෝරාගත් fields පමණක් නව type එකට ගන්නවා. Omit: දුන් fields ඉවත් කරනවා. Database එක id generate කරන විට CreateProduct එකේ id අවශ්‍ය නැහැ.

## 4. Readonly සහ Record

```typescript
type ReadonlyProduct = Readonly<Product>;
type Category = "Electronics" | "Clothing" | "Food";
type ProductCount = Record<Category, number>;
const counts: ProductCount = {
    Electronics: 25, Clothing: 40, Food: 15
};
```

Readonly property assignment එක compile time එකේ වළක්වයි. Nested objects automatically deeply readonly නොවේ. Record එක keys සියල්ලට value type එක නියම කරනවා.

| Utility | කාර්යය |
| --- | --- |
| Partial | සියලු properties optional |
| Required | සියලු properties required |
| Pick | තෝරාගත් fields |
| Omit | දුන් fields හැර අනෙක් fields |
| Readonly | assignment සීමා කිරීම |
| Record | typed key-value object |

**වැදගත්:** Pick/Omit runtime object එකෙන් fields ඉවත් නොකරයි. අවශ්‍ය fields පමණක් අලුත් object එකකට assign කරන්න.

## Common mistakes & revision

- Partial එකේ value එකක් අනිවාර්යයෙන් තිබෙනවා කියා assume නොකරන්න.
- Omit භාවිතයෙන් sensitive runtime data ඉවත් වේ යැයි සිතන්න එපා.
- Readonly යනු Object.freeze නොවේ.
- Record එකට අවශ්‍ය සියලු keys ඇතුළත් කරන්න.

## Next.js connection

Next.js update form එකක changed fields සඳහා Partial<Product> භාවිත කරන්න පුළුවන්. Public product card සඳහා Pick වලින් shape එක හදා, server එකේ අවශ්‍ය fields පමණක් තෝරා object එක සාදන්න. Request body runtime validate කිරීමත් අවශ්‍යයි.

## Practical

[Exercise, starter and reference solution](../../practicals/phase-03/lesson-03-utility-types/README.md). මුලින් ඔබම practical එක කරන්න.

## MCQs

1. Which makes fields optional? A. Partial B. Required C. Record
2. Which excludes id? A. Pick<Product, "id"> B. Omit<Product, "id"> C. Readonly<Product>
3. Does Readonly freeze an object at runtime? A. Yes B. Only strings C. No

<details>
<summary>Answers</summary>

1. A — සියලු properties optional වෙනවා.
2. B — id හැර අනෙක් fields ලැබෙනවා.
3. C — compile-time restriction එකක් පමණයි.

</details>

[← Contents](README.md) · [Previous lesson](lesson-02-generic-constraints.md) · [Next lesson](lesson-04-advanced-types.md)
