# Phase 01 – Lesson 04: Variables and Basic Data Types

[← Contents](README.md) · [Previous lesson](lesson-03-environment-setup.md) · [Next lesson](lesson-05-type-annotation-inference.md)

## Learning outcomes

- let, const, var සහ block scope තේරුම් ගැනීම.
- string, number, boolean, null, undefined භාවිතය.
- any සහ unknown අතර වෙනස.

## Variables

```typescript
const productId: number = 101;
let quantity: number = 1;
quantity = 3;
```

`const` binding එකකට නැවත assign කරන්න බැහැ. Object property values වෙනස් වීම එයින් අනිවාර්යයෙන් නවත්වන්නේ නැහැ. `let` යනු reassignable block-scoped variable එකක්. `var` සාමාන්‍යයෙන් function/global scoped නිසා modern apps වල avoid කරන්න.

## Basic types

| Type | Example | Purpose |
| --- | --- | --- |
| string | "Next.js" | Text |
| number | 12000 | Integers/decimals |
| boolean | true | Status |
| null | null | Explicit absence |
| undefined | undefined | Missing value |
| any | any value | Type checking බොහෝ දුරට අත්හරී |
| unknown | unknown value | Type check කර භාවිත කරන්න |

```typescript
const courseName: string = "Next.js Fundamentals";
const coursePrice: number = 12000;
let isEnrollmentOpen: boolean = true;
let courseImage: string | null = null;
console.log(`Course: ${courseName}, Rs. ${coursePrice}`);
isEnrollmentOpen = false;
```

`string | null` කියන්නේ දෙකෙන් එකක් assign කළ හැකි union type එකක්.

```typescript
const response: unknown = 3500;
if (typeof response === "number") {
    console.log(response.toFixed(2)); // 3500.00
}
```

unknown එක type check කරන තුරු type-specific operations කළ නොහැක. any එකේදී බොහෝ checks නැති වෙනවා.

## Next.js connection

Login status → boolean. Course title → string. Price → number. Optional image → string | null. Unknown API inputs → validation before use.

## Common mistakes

- const value එක reassign කිරීම.
- "true" string එක boolean true සමඟ පැටලීම.
- any වැඩිපුර භාවිත කිරීම.

## Quick revision

Default const; reassign නම් let. Unknown → check before use.

## Practical

[Course Management](../../practicals/phase-01/lesson-04-course-management/README.md). මුලින් starter එක complete කරන්න.

## Knowledge check

1. Reassignment අවශ්‍ය නොවන variable keyword එක?
2. Unknown value එකක් safe ලෙස භාවිත කිරීමට?

<details>
<summary>Show answers</summary>

1. const.
2. Type එක check කරන්න.

</details>

[← Contents](README.md) · [Previous lesson](lesson-03-environment-setup.md) · [Next lesson](lesson-05-type-annotation-inference.md)
