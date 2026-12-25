# Phase 03 – Lesson 04: Type Assertions and Advanced Types

[← Contents](README.md) · [Practical](../../practicals/phase-03/lesson-04-advanced-types/README.md)

## Learning outcomes

- Distinguish type assertions from conversion and validation.
- Narrow unknown values safely.
- Use never and exhaustive checks.

## 1. Type Assertion (as)

සමහර අවස්ථාවල අපි type එක compiler එකට වඩා හොඳින් දන්නවා. ඒ බව TypeScript එකට දැන්වීමට as භාවිත කරනවා.

```typescript
type Product = { id: number; name: string; price: number; category: string };
const apiData: unknown = { id: 1, name: "Laptop", price: 150000, category: "Electronics" };
const product = apiData as Product;
console.log(product.name);
```

මෙය compiler එකට විශ්වාස කරන්න කියන එකක් පමණයි. Runtime validation එකක් හෝ type conversion එකක් නොවේ. API data වැරදි වුණොත් assertion එකෙන් එය හඳුනාගන්නේ නැහැ.

## 2. Conversion

```typescript
const inputPrice = "250000";
const price = Number(inputPrice);
console.log(typeof price); // number
console.log(Number.isFinite(price)); // true
```

Number() මගින් runtime value එක convert කරනවා. "abc" convert කළොත් NaN ලැබෙනවා. ඒ නිසා finite number එකක්ද check කරන්න. Form input වලදී මෙය වැදගත්.

## 3. unknown සහ narrowing

any භාවිත කළොත් type checking බොහෝ දුරට නැති වෙනවා. unknown එකක් නම් භාවිත කිරීමට පෙර type එක check කරන්න වෙනවා.

```typescript
function processData(data: unknown): void {
    if (typeof data === "string") {
        console.log(data.toUpperCase());
    } else if (typeof data === "number") {
        console.log(data * 2);
    } else if (typeof data === "boolean") {
        console.log(data);
    } else {
        console.log("Unsupported data");
    }
}
```

typeof null යනු "object". Array එකත් object එකක්. Object data check කරන විට null නොවන බවත්, අවශ්‍ය properties නිවැරදි type වලින් ඇති බවත් check කරන්න.

```typescript
type Product = { id: number; name: string; price: number; category: string };
function isProduct(data: unknown): data is Product {
    if (typeof data !== "object" || data === null) return false;
    return "id" in data && typeof data.id === "number"
        && "name" in data && typeof data.name === "string"
        && "price" in data && typeof data.price === "number"
        && "category" in data && typeof data.category === "string";
}
```

මෙය basic shape validation එකක්. Business rules (positive price, valid category) වෙනම validate කරන්න.

## 4. never සහ exhaustive checking

```typescript
function throwError(message: string): never {
    throw new Error(message);
}
try {
    throwError("Product not found");
} catch (error) {
    if (error instanceof Error) console.log(error.message);
}
```

never return type එකෙන් function එක සාමාන්‍ය ලෙස return නොවන බව කියනවා. void නම් function එක අවසන් විය හැකියි, result එකක් return නොකර.

```typescript
type PaymentStatus = "pending" | "success" | "failed";
function getPaymentMessage(status: PaymentStatus): string {
    switch (status) {
        case "pending": return "Payment is pending.";
        case "success": return "Payment was successful.";
        case "failed": return "Payment failed.";
        default:
            const invalid: never = status;
            throw new Error("Invalid payment status: " + invalid);
    }
}
```

අනාගතයේ union එකට "refunded" එකතු කර case එක අමතක කළොත් never assignment එක compile error එකක් දෙනවා.

## Common mistakes & revision

- as Product එක runtime checker එකක් නොවේ.
- as number සහ Number() එකම දෙයක් නොවේ.
- typeof data === "object" පමණින් Product බව තහවුරු නොවේ.
- void සහ never වෙනස්; exhaustive switch එකේ never assignment එක වැදගත්.

## Next.js connection

Next.js Route Handler එකකට ලැබෙන request data unknown ලෙස සලකා shape සහ business rules check කරන්න. API response එකකට assertion එකක් දාලා විශ්වාස කිරීම පමණක් ප්‍රමාණවත් නැහැ. Payment status අනුව UI message එකක් return කරන function එකට exhaustive switch යොදන්න.

## Practical

[Exercise, starter and reference solution](../../practicals/phase-03/lesson-04-advanced-types/README.md). මුලින් ඔබම practical එක කරන්න.

## MCQs

1. Does as Product validate data at runtime? A. Yes B. No C. Sometimes
2. Which converts a string to a number? A. as number B. keyof C. Number()
3. Which type represents a function that always throws? A. never B. void C. string

<details>
<summary>Answers</summary>

1. B — assertion එක compile-time instruction එකක්.
2. C — Number() runtime conversion කරනවා; NaN check කරන්න.
3. A — function එක සාමාන්‍යයෙන් return නොවේ.

</details>

[← Contents](README.md) · [Previous lesson](lesson-03-utility-types.md) · [Next lesson](lesson-05-enums.md)
