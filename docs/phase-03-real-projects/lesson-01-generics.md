# Phase 03 – Lesson 01: Introduction to Generics

[← Contents](README.md) · [Practical](../../practicals/phase-03/lesson-01-generic-data-manager/README.md)

## Learning outcomes

- Write generic functions and object types.
- Understand type inference.
- Handle empty arrays safely.

## 1. Generics කියන්නේ මොනවාද?

එකම function එක number, string, Product හෝ Customer වැනි විවිධ types සඳහා භාවිත කරන්න Generics උපකාරී වෙනවා. any භාවිත කළ විට type information නැති වෙනවා. Generic එකකින් ඒ information රැකගන්න පුළුවන්.

```typescript
function identity<T>(value: T): T {
    return value;
}
const title = identity("Laptop");
const count = identity<number>(5);
```

T කියන්නේ type parameter එක. Argument එකෙන් compiler එකට type එක infer කරන්නත් පුළුවන්. Explicit type argument එකක් දිය හැකියි.

## 2. Generic array function

```typescript
function getFirstItem<T>(items: T[]): T | undefined {
    return items[0];
}
console.log(getFirstItem(["Laptop", "Mouse"]));
console.log(getFirstItem<number>([])); // undefined
```

Array එක empty නම් index 0 හි value එක undefined. ඒ නිසා original return type එක T පමණක් නොව T | undefined ලෙස නිවැරදි කරන්න. noUncheckedIndexedAccess compiler option එක මේ අවදානම හඳුනාගන්න උදව් වෙනවා.

## 3. Generic API response

```typescript
type ApiResponse<T> = {
    success: boolean;
    data: T;
    message: string;
};
type Product = { id: number; name: string; price: number };
const response: ApiResponse<Product[]> = {
    success: true,
    data: [{ id: 1, name: "Laptop", price: 1200 }],
    message: "Products loaded"
};
```

T වෙනුවට Product[] යෙදූ විට data property එක product array එකක්. Customer[] ද යොදාගත හැකියි. Response structure එක නැවත ලිවීම අවශ්‍ය නැහැ.

## Common mistakes & revision

- T සහ any එකම දෙයක් නොවේ.
- හිස් array එකක් හැමවිටම value එකක් return කරන බව assume කරන්න එපා.
- ApiResponse එකට type argument එක දීමට අමතක කරන්න එපා.

මතක තබාගන්න: Generic = reusable code + type safety.

## Next.js connection

Next.js product list එකකට සහ customer list එකකට එකම ApiResponse<T> type එක භාවිත කළ හැකියි. Data එකේ type දන්න නිසා autocomplete සහ type checking ලැබෙනවා. නමුත් actual server response එක runtime validate කිරීම වෙනම කළ යුතුයි.

## Practical

[Exercise, starter and reference solution](../../practicals/phase-03/lesson-01-generic-data-manager/README.md). මුලින් ඔබම practical එක කරන්න.

## MCQs

1. What is T? A. Loop B. Type parameter C. String only
2. What is returned at index 0 of an empty array? A. 0 B. null C. undefined
3. Which represents product list data? A. ApiResponse<Product[]> B. ApiResponse<boolean> C. string

<details>
<summary>Answers</summary>

1. B — T වෙනුවට වෙනත් type එකක් යොදන්න පුළුවන්.
2. C — element එකක් නැති නිසා undefined.
3. A — data property එක Product array එකක්.

</details>

[← Contents](README.md) · [Next lesson](lesson-02-generic-constraints.md)
