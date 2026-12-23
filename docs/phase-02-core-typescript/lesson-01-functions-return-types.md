# Lesson 01 – Functions and Return Types

### 1. Typed parameters
Function parameters should have explicit types.
```ts
function calculateSubtotal(price: number, quantity: number): number {
    return price * quantity;
}
```
`price: number` and `quantity: number` are parameter types. `: number` after the parentheses is the return type.

### 2. Return types
A function declared with `: string` must return a string.
```ts
function greet(name: string): string {
    return `Hello, ${name}`;
}
```

### 3. void
Use `void` when a function performs an action but has no useful return value.
```ts
function displayMessage(message: string): void {
    console.log(message);
}
```

### 4. Arrow functions
```ts
const getTotal = (price: number, quantity: number): number =>
    price * quantity;
```

### Next.js connection
Typed helper functions can calculate cart totals or format values before a component renders. Reuse helpers rather than repeating calculations in JSX.
