# Phase 01 – Lesson 07: Objects

[← Contents](README.md) · [Previous lesson](lesson-06-arrays-tuples.md) · [Phase 02 roadmap](../phase-02-core-typescript/README.md)

## Learning outcomes

- Objects, typed properties සහ nested objects.
- type, interface සහ optional properties හඳුනාගැනීම.
- Object arrays භාවිත කිරීම.

## Objects

Related data එක key-value pairs ලෙස තබාගන්න.

```typescript
const product = { id: 101, name: "Laptop", price: 150000 };
console.log(product.name);
product.price = 145000;
```

const binding එක reassign කරන්න බැහැ. Property එකක් update කළ හැකියි (readonly නොවේ නම්).

## Type aliases

```typescript
type Product = {
    id: number;
    name: string;
    price: number;
    description?: string;
};
const product: Product = { id: 101, name: "Laptop", price: 150000 };
```

description optional නිසා object එකේ නොතිබුණත් valid.

## Interfaces and nested objects

```typescript
interface Guest {
    id: number;
    name: string;
    phone?: string;
    address: { city: string; country: string };
}

const guest: Guest = {
    id: 501,
    name: "Guest A",
    address: { city: "Matara", country: "Sri Lanka" }
};
console.log(guest.address.city);
if (guest.phone) console.log(guest.phone);
```

Interface එකක් `extends` මගින් extend කළ හැකියි. Type alias එකක් union types සහ intersection types සඳහාත් භාවිත කළ හැකියි. Object shape සඳහා දෙකම හොඳයි.

## Object arrays

```typescript
type Product = { id: number; name: string; price: number };
const products: Product[] = [
    { id: 1, name: "Laptop", price: 150000 },
    { id: 2, name: "Mouse", price: 3500 }
];
const expensive = products.filter(product => product.price > 5000);
console.log(expensive.map(product => product.name)); // ["Laptop"]
```

## Next.js connection

API responses සහ component props වල object structure type කරන්න. External API data runtime validation එකක් හරහා verify කරන්න; interface එක පමණක් ප්‍රමාණවත් නැහැ.

## Common mistakes

- Required properties omit කිරීම.
- Optional property එක undefined විය හැකි බව අමතක කිරීම.
- Type එකක් runtime validation එකක් ලෙස සැලකීම.

## Quick revision

Object = related data. type/interface = structure. ? = optional. Nested object = object inside object.

## Practical

[Hotel Management](../../practicals/phase-01/lesson-07-hotel-management/README.md). මුලින් starter එක complete කරන්න.

## Knowledge check

1. Object structures define කිරීමට භාවිත කළ හැක්කේ?
2. phone?: string එක required ද?

<details>
<summary>Show answers</summary>

1. type සහ interface දෙකම.
2. නැහැ, optional.

</details>

[← Contents](README.md) · [Previous lesson](lesson-06-arrays-tuples.md) · [Phase 02 roadmap](../phase-02-core-typescript/README.md)
