# Lesson 08 – Type Narrowing

### 1. typeof
```ts
function displayId(id: number | string): void {
    if (typeof id === "number") console.log(id.toFixed(0));
    else console.log(id.toUpperCase());
}
```

### 2. in
```ts
type Admin = { name: string; permissions: string[] };
type Customer = { name: string; shippingAddress: string };
function displayUser(user: Admin | Customer): void {
    if ("permissions" in user) console.log(user.permissions);
    else console.log(user.shippingAddress);
}
```

### 3. instanceof
Use `instanceof` to check whether an object is an instance of a class, for example `value instanceof Date`.

### 4. Null checks
```ts
function displayName(name: string | null): void {
    if (name !== null) console.log(name.toUpperCase());
}
```
Note: `typeof null` is `"object"` in JavaScript. Check null explicitly.

### 5. Custom type guard
```ts
function isAdmin(user: Admin | Customer): user is Admin {
    return "permissions" in user;
}
```
`user is Admin` is a type predicate.

### 6. Discriminated union
```ts
type ApiResponse =
    | { status: "loading" }
    | { status: "success"; data: string[] }
    | { status: "error"; message: string };
```
Check `response.status` in a switch to access only the properties valid for that state.

### Next.js connection
Discriminated unions are useful for loading, success and error states in data-fetching components.
