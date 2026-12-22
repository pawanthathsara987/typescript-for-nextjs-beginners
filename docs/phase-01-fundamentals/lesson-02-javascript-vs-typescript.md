# Phase 01 – Lesson 02: JavaScript vs TypeScript

[← Contents](README.md) · [Previous lesson](lesson-01-introduction.md) · [Next lesson](lesson-03-environment-setup.md)

## Learning outcomes

- Dynamic typing සහ static type checking වෙනස.
- Function parameters සහ return types හඳුනාගැනීම.
- Compile-time type error සහ runtime error අතර වෙනස.

## Dynamic typing vs static type checking

JavaScript වල variable එකකට විවිධ types වල values assign කළ හැකියි.

```javascript
let price = 2500;
price = "Free";
console.log(price); // Free
```

TypeScript වල number type එක define කළ විට string එකක් assign කිරීම type error එකක්.

```typescript
let price: number = 2500;
price = 3000;
// price = "Free"; // Type error
```

JavaScript ට types නැති බව මෙයින් අදහස් නොවේ; එය dynamically typed.

## Shopping cart example

```javascript
function addPrices(a, b) {
    return a + b;
}
console.log(addPrices(3500, "6500")); // 35006500
```

String concatenation නිසා වැරදි total එකක් ලැබෙනවා. TypeScript භාවිතයෙන්:

```typescript
function addPrices(a: number, b: number): number {
    return a + b;
}
console.log(addPrices(3500, 6500)); // 10000
// addPrices(3500, "6500"); // Type error
```

## Compile-time vs runtime

| Error | Example |
| --- | --- |
| Type error | `let name: string = 123;` |
| Runtime error | `JSON.parse("Invalid JSON")` |

JSON parse example එකේ types valid වුණත් ක්‍රියාත්මක කරන විට SyntaxError එකක් ලැබෙනවා.

## Next.js connection

Cart totals, API models සහ object properties වල typing මගින් වැරදි arguments සහ typos හඳුනාගන්න පුළුවන්.

## Common mistakes

- TypeScript JavaScript වගේම runtime behavior එක තබාගනී.
- Type annotations තිබුණත් invalid external data verify කරන්න.

## Quick revision

JS: dynamic typing. TS: static type checking. Runtime validation: actual data checking.

## Practical

[Food Ordering](../../practicals/phase-01/lesson-02-food-ordering/README.md). මුලින් starter එක complete කරන්න.

## Knowledge check

1. JavaScript වල 100 + "50" result එක?
2. TypeScript annotations runtime validation එකක්ද?

<details>
<summary>Show answers</summary>

1. String "10050".
2. නැහැ.

</details>

[← Contents](README.md) · [Previous lesson](lesson-01-introduction.md) · [Next lesson](lesson-03-environment-setup.md)
