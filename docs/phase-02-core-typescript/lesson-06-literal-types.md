# Lesson 06 – Literal Types

### 1. A single literal
```ts
let role: "Admin" = "Admin";
// role = "Customer"; // TypeScript error
```

### 2. Literal union
```ts
type BookingStatus = "Pending" | "Confirmed" | "CheckedIn" | "CheckedOut" | "Cancelled";
```

### 3. Function parameter
```ts
type DeliveryType = "Standard" | "Express";
function getFee(type: DeliveryType): number {
    return type === "Express" ? 600 : 300;
}
```

### 4. as const
```ts
const roles = ["Admin", "Customer", "Manager"] as const;
type UserRole = typeof roles[number];
```
`as const` preserves literal values and makes the array readonly.

### Next.js connection
Literal unions are useful for roles, order statuses, payment methods and component variants.
