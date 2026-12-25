# Phase 03 – Lesson 02: Generic Constraints and Defaults

[← Contents](README.md) · [Practical](../../practicals/phase-03/lesson-02-generic-constraints/README.md)

## Learning outcomes

- Use extends to constrain generic types.
- Access valid keys with keyof and T[K].
- Define default type parameters.

## 1. Generic Constraints

Generic T එකේ id හෝ name field එකක් තිබෙන බව compiler එක දන්නේ නැහැ. extends භාවිතයෙන් අවම shape එක නියම කරමු.

```typescript
function displayDetails<T extends { id: number; name: string }>(item: T): void {
    console.log(item.id, item.name);
}
displayDetails({ id: 1, name: "Laptop", price: 150000 });
// displayDetails({ price: 150000 }); // Error
```

id සහ name තිබිය යුතුයි. අමතර properties තිබුණාට ප්‍රශ්නයක් නැහැ. මෙය class inheritance එකක් නොව type constraint එකක්.

## 2. keyof සහ indexed access

```typescript
function getProperty<T, K extends keyof T>(object: T, key: K): T[K] {
    return object[key];
}
const product = { name: "Laptop", price: 150000 };
const name = getProperty(product, "name"); // string
const price = getProperty(product, "price"); // number
// getProperty(product, "email"); // Error
```

- keyof T: type එකේ valid property names.
- K extends keyof T: key එක valid property එකක් විය යුතුයි.
- T[K]: එම property එකේ value type එක.

## 3. Generic default

```typescript
type ApiResponse<T = string> = {
    success: boolean;
    data: T;
    message: string;
};
const result: ApiResponse = { success: true, data: "Data loaded", message: "OK" };
const numberResult: ApiResponse<number> = { success: true, data: 200, message: "OK" };
```

Type argument එක නොදුන්නොත් T string. Explicit argument එකක් තිබුණොත් ඒ type එක යොදනවා. මෙය runtime default parameter එකක් නොවේ.

## Common mistakes & revision

- Constraint නොදී item.id භාවිත කරන්න එපා.
- key: string වෙනුවට valid keys පමණක් පිළිගන්න.
- T[K] return type එක property එක අනුව වෙනස් වෙනවා.

මතක තබාගන්න: extends = limitation; keyof = keys; T[K] = value type; T = string = default type.

## Next.js connection

Reusable React table එකක column එක keyof T ලෙස type කළොත් Product table එකකට නොපවතින email column එකක් යොදන විට compile error එකක් ලැබෙනවා. Product සහ Customer tables දෙකටම helper එක භාවිත කළ හැකියි.

## Practical

[Exercise, starter and reference solution](../../practicals/phase-03/lesson-02-generic-constraints/README.md). මුලින් ඔබම practical එක කරන්න.

## MCQs

1. Which syntax constrains T? A. T extends X B. T = X C. any
2. keyof returns what? A. Values B. Property names C. Length
3. In ApiResponse<T = string>, the default is? A. never B. number C. string

<details>
<summary>Answers</summary>

1. A — T එක X shape එක සපුරාලිය යුතුයි.
2. B — valid keys වල union එක ලබාදෙනවා.
3. C — argument නොදුන්නොත් string.

</details>

[← Contents](README.md) · [Previous lesson](lesson-01-generics.md) · [Next lesson](lesson-03-utility-types.md)
