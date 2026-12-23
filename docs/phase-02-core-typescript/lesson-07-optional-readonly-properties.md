# Lesson 07 – Optional and Readonly Properties

### 1. Optional property
```ts
interface User {
    id: number;
    name: string;
    phone?: string;
}
```
The phone property may be omitted.

### 2. Readonly property
```ts
interface Product {
    readonly id: number;
    name: string;
}
```
TypeScript prevents reassignment through this type. `readonly` is a compile-time restriction; it does not freeze the object at runtime.

### 3. Optional chaining
```ts
const phoneLength = user.phone?.length;
```
If phone is null or undefined, the expression returns undefined.

### 4. Nullish coalescing
```ts
const displayPhone = user.phone ?? "Not provided";
```
The fallback is used only for null or undefined.
`0 || 10` is 10, while `0 ?? 10` is 0.

### 5. Readonly arrays
```ts
const names: readonly string[] = ["Pawan", "Kamal"];
```
Mutating methods such as `push` are unavailable.

### Next.js connection
Use optional props for details users may not provide and readonly identifiers to prevent accidental reassignment in application code.
