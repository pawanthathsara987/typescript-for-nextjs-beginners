# Lesson 05 – Union and Intersection Types

### 1. Union means OR
```ts
type UserId = number | string;
```
A value may be a number or a string.

### 2. Literal union
```ts
type PaymentStatus = "Pending" | "Success" | "Failed";
```
Only the listed exact values are accepted.

### 3. Intersection means AND
```ts
type PaymentDetails = { paymentId: string; amount: number; };
type TransactionDetails = { transactionId: string; status: PaymentStatus; };
type Payment = PaymentDetails & TransactionDetails;
```
A Payment object must satisfy both structures.

### 4. Narrow a union
```ts
function displayId(id: number | string): void {
    if (typeof id === "number") console.log(id.toFixed(0));
    else console.log(id.toUpperCase());
}
```

### Next.js connection
Use unions for states and roles; use intersections when an object combines reusable structures.
