# Lesson 02 – Optional and Default Parameters

### 1. Optional parameter
`?` means the caller may omit the argument.
```ts
function greet(name: string, title?: string): string {
    return title ? `Hello ${title} ${name}` : `Hello ${name}`;
}
```
Optional parameters should come after required parameters.

### 2. Default parameter
A default is used when an argument is omitted or `undefined`.
```ts
function roomCost(price: number, nights: number = 1): number {
    return price * nights;
}
```
`roomCost(5000)` returns 5000; `roomCost(5000, 3)` returns 15000.

### Difference
- `phone?: string`: may be omitted; inside the function it may be `undefined`.
- `nights: number = 1`: uses 1 when omitted.

### Next.js connection
Optional props can represent information that a component does not always need, such as a subtitle or description.
