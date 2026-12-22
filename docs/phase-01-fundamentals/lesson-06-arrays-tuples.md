# Phase 01 – Lesson 06: Arrays and Tuples

[← Contents](README.md) · [Previous lesson](lesson-05-type-annotation-inference.md) · [Next lesson](lesson-07-objects-types.md)

## Learning outcomes

- Typed arrays නිර්මාණය කිරීම සහ index access.
- push, pop, map, filter.
- Tuples සහ tuple arrays.

## Array

```typescript
const courses: string[] = ["HTML", "CSS", "TypeScript"];
console.log(courses[0]); // HTML
console.log(courses.length); // 3
```

Index zero සිට ආරම්භ වේ. `Array<string>` ලෙසත් ලියන්න පුළුවන්. `const` array එකක elements වෙනස් කළ හැකියි.

## Methods

```typescript
const prices = [1000, 2000, 3000];
prices.push(4000);
prices.pop();
const discounted = prices.map(price => price * 0.9);
const expensive = prices.filter(price => price > 1500);
console.log(discounted); // [900,1800,2700]
console.log(expensive); // [2000,3000]
```

push/pop original array එක වෙනස් කරනවා. map/filter අලුත් array එකක් return කරනවා (callback එකින් object mutations වැනි side effects නොකළහොත්).

## Tuple

```typescript
const student: [number, string] = [101, "Student A"];
const students: [number, string][] = [
    [101, "Student A"],
    [102, "Student B"]
];
```

Tuple එක position අනුව type එකක් නියම කරනවා. `[101, "Student A", 102, "Student B"]` එක two-element tuple එකකට assign කළ නොහැකියි. Runtime එකේ tuple එකත් array එකක්; readonly tuple භාවිතයෙන් mutations සීමා කිරීමට හැකියි.

## Next.js connection

React component එකක list display කිරීමේදී map() ප්‍රයෝජනවත්. මෙය Next.js පටන් ගත් පසු භාවිත කළ හැකි TSX preview එකක් (මෙම standalone project එකට copy නොකරන්න):

```tsx
export default function CoursesPage() {
    const courses = ["HTML", "CSS", "TypeScript"];
    return <ul>{courses.map(course => <li key={course}>{course}</li>)}</ul>;
}
```

List keys unique/stable විය යුතුයි. Product objects වල ID key ලෙස භාවිත කරන්න.

## Common mistakes

- Tuple length mismatch.
- names සහ prices වෙනම arrays භාවිත කළ විට index alignment ගිලිහීම. Lesson 07 object array approach එක වඩා maintainable.

## Quick revision

push add; pop remove; map transform; filter select.

## Practical

[Shopping Cart](../../practicals/phase-01/lesson-06-shopping-cart/README.md). මුලින් starter එක complete කරන්න.

## Knowledge check

1. Array එකේ පළමු index එක?
2. Multiple two-element tuples ගබඩා කරන type එක?

<details>
<summary>Show answers</summary>

1. 0.
2. [number, string][].

</details>

[← Contents](README.md) · [Previous lesson](lesson-05-type-annotation-inference.md) · [Next lesson](lesson-07-objects-types.md)
