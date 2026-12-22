# Phase 01 – Lesson 01: Introduction to TypeScript

[← Contents](README.md) · [Next lesson](lesson-02-javascript-vs-typescript.md)

## Learning outcomes

- TypeScript සහ JavaScript සම්බන්ධය තේරුම් ගැනීම.
- Static type checking සහ compilation හඳුනාගැනීම.
- පළමු TypeScript program එක ලිවීම.

## What is TypeScript?

TypeScript කියන්නේ JavaScript මත ගොඩනැගුණු, static type checking එක එකතු කරන programming language එකක්. Microsoft විසින් නිර්මාණය කරන ලදී. JavaScript වල variables, functions, objects වැනි concepts TypeScript වලත් තිබෙනවා.

**TypeScript = JavaScript + Type System**

## Why use TypeScript?

University student portal එකක student ගේ වයස number එකක් විය යුතුයි.

```typescript
let age: number = 23;
age = 24;
console.log(age); // 24
// age = "Twenty four"; // Type error
```

`: number` කියන්නේ annotation එක. String එකක් assign කළොත් type checker එක කලින් වැරැද්ද පෙන්වනවා.

## Compilation

TypeScript source (.ts) → Type checking / JavaScript generation → JavaScript (.js) → execution.

සාමාන්‍යයෙන් browser එක TypeScript annotations සෘජුව execute කරන්නේ නැහැ. Compiler හෝ build tool එක type information ඉවත් කරනවා. Type error තිබුණත් compiler settings අනුව JS emit වෙන්න පුළුවන්.

## Next.js connection

User profiles, component props, API response types සහ forms සඳහා TypeScript code contracts වැදගත්. නමුත් TypeScript external data runtime එකේ automatically validate කරන්නේ නැහැ.

## Common mistakes

- Number එකක් වෙනුවට string එකක් දීම: quotation marks ඉවත් කරන්න.
- Type checking සියලු runtime issues නවත්වනවා කියලා සිතීම: runtime validation වෙනම අවශ්‍යයි.

## Quick revision

`.ts` = TypeScript source; `.js` = JavaScript. Static type checking මගින් කලින් errors හඳුනාගන්නවා.

## Practical

[Student Profile](../../practicals/phase-01/lesson-01-student-profile/README.md). මුලින් starter එක complete කරන්න.

## Knowledge check

1. TypeScript මත ගොඩනැගුණු භාෂාව කුමක්ද?
2. TypeScript සියලු runtime errors නවත්වනවාද?

<details>
<summary>Show answers</summary>

1. JavaScript
2. නැහැ; runtime validation වෙනම අවශ්‍යයි.

</details>

[← Contents](README.md) · [Next lesson](lesson-02-javascript-vs-typescript.md)
