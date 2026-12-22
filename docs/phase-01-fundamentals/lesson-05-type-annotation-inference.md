# Phase 01 – Lesson 05: Type Annotation and Type Inference

[← Contents](README.md) · [Previous lesson](lesson-04-variables-data-types.md) · [Next lesson](lesson-06-arrays-tuples.md)

## Learning outcomes

- Type Annotation සහ Type Inference අතර වෙනස.
- let සහ const primitive type inference.
- Function return types infer වන ආකාරය.

## Type annotation

Developer විසින් type එක ලියනවා.

```typescript
let price: number = 5000;
```

## Type inference

TypeScript compiler එක value/context එකෙන් type එක තීරණය කරනවා.

```typescript
let price = 5000;
price = 7500;
// price = "Free"; // Type error
```

දෙකම type safety ලබාදෙනවා. `const status = "pending"` හි literal type එක "pending" වන අතර `let status = "pending"` හි type එක string ලෙස widen වෙනවා (වෙන වෙනම examples ලෙස සලකන්න).

## Functions

```typescript
function calculateTotal(price: number, quantity: number) {
    return price * quantity;
}
const total = calculateTotal(850, 3);
console.log(total); // 2550
```

Return type එක number ලෙස infer වෙනවා. Standalone parameters types නොලියා තැබුවොත් strict mode එකේ implicit any error ඇතිවිය හැකියි.

## When to annotate?

- Obvious initial value → inference.
- Multiple permitted types → explicit type.
- Function parameters when no contextual type → annotation.

```typescript
let image: string | null = null;
image = "/images/product.png";
```

VS Code හි variable එක මත hover කර inferred type එක බලන්න.

## Next.js connection

Component props සහ API contracts වල explicit types පැහැදිලි විය යුතුයි; local obvious variables සඳහා inference භාවිත කරන්න.

## Common mistakes

Inference කියන්නේ any නෙවෙයි. Initial value එකක් string නම් පසුව number assign කරන්න බැහැ (type එක ඒ සඳහා allow නොකළහොත්).

## Quick revision

Annotation: I tell TypeScript. Inference: TypeScript figures it out.

## Practical

[Event Ticket Booking](../../practicals/phase-01/lesson-05-event-ticket-booking/README.md). මුලින් starter එක complete කරන්න.

## Knowledge check

1. let price = 5000 හි inferred type එක?
2. function add(a: number,b: number) { return a+b; } return type එක?

<details>
<summary>Show answers</summary>

1. number.
2. number.

</details>

[← Contents](README.md) · [Previous lesson](lesson-04-variables-data-types.md) · [Next lesson](lesson-06-arrays-tuples.md)
