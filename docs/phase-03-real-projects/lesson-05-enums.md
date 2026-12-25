# Phase 03 – Lesson 05: Enums

[← Contents](README.md) · [Practical](../../practicals/phase-03/lesson-05-enums/README.md)

## Learning outcomes

- Define numeric and string enums.
- Use enum values in a typed object.
- Display readable enum values and status messages.

## 1. Enums කියන්නේ මොනවාද?

සීමිත named constants සමූහයක් enum එකකින් නිරූපණය කරන්න පුළුවන්. Order priority, status, payment method වගේ values සඳහා මෙය යොදාගන්න පුළුවන්.

## 2. Numeric enum

```typescript
enum OrderPriority {
    Low,
    Medium,
    High,
    Urgent
}
console.log(OrderPriority.High); // 2
console.log(OrderPriority[OrderPriority.High]); // High
```

Default numeric values 0 සිට පටන් ගන්නවා. Low=0, Medium=1, High=2, Urgent=3. Readable නම සඳහා numeric enum එකේ reverse mapping භාවිත කරන්න.

## 3. String enum

```typescript
enum OrderStatus {
    Pending = "PENDING",
    Processing = "PROCESSING",
    Shipped = "SHIPPED",
    Delivered = "DELIVERED",
    Cancelled = "CANCELLED"
}
enum PaymentMethod {
    Card = "CARD",
    BankTransfer = "BANK_TRANSFER",
    CashOnDelivery = "CASH_ON_DELIVERY"
}
```

String values නිසා logs සහ API data කියවීම පහසුයි. String enum එකට numeric enum වගේ reverse mapping නැහැ.

## 4. Typed order

```typescript
type Order = {
    id: number;
    status: OrderStatus;
    priority: OrderPriority;
    paymentMethod: PaymentMethod;
};
const order: Order = {
    id: 101,
    status: OrderStatus.Processing,
    priority: OrderPriority.High,
    paymentMethod: PaymentMethod.Card
};
```

switch එකක case OrderStatus.Processing ලෙස ලියන්න. Typo එකක් ඇති string value එකකට වඩා enum member එක භාවිත කිරීමෙන් compiler errors හඳුනාගන්න පහසුයි.

## 5. Enum vs literal union

```typescript
type Status = "pending" | "processing" | "shipped";
```

Literal union එක compile-time type එකක්. සාමාන්‍ය enum එකට emitted JavaScript runtime object එකක් තිබෙනවා. සරල status fields සඳහා literal union එකක් ප්‍රමාණවත් විය හැකියි; runtime named constants අවශ්‍ය විට enum එකක් යෝග්‍යයි.

## Common mistakes & revision

- Arrow function එකක් const displayOrder = (...) => {} ලෙස ලියන්න; = අමතක නොකරන්න.
- Numeric priority print කළොත් number එකක් ලැබේ; Reverse mapping මගින් readable label එක ගන්න.
- String enum value එකට reverse mapping භාවිත කරන්න එපා.
- Unknown API string එකක් enum බව assume නොකරන්න.

## Next.js connection

Next.js order dashboard එකේ status badge එක, priority filter එක සහ payment method label එක සකස් කිරීමට enum හෝ literal union භාවිත කරන්න පුළුවන්. External API එකේ raw status එක enum එකට පරිවර්තනය කිරීමට පෙර validate කරන්න.

## Practical

[Exercise, starter and reference solution](../../practicals/phase-03/lesson-05-enums/README.md). මුලින් ඔබම practical එක කරන්න.

## MCQs

1. Default first numeric enum value? A. 1 B. 0 C. undefined
2. What returns a numeric enum member name? A. OrderPriority[OrderPriority.High] B. OrderPriority.High C. typeof OrderPriority
3. Which has no reverse mapping? A. Numeric enum B. String enum C. Both always

<details>
<summary>Answers</summary>

1. B — explicit values නොදුන්නොත් 0 සිට ආරම්භ වෙනවා.
2. A — numeric value එකෙන් member name එක ලබාගන්නවා.
3. B — string enum වල reverse mapping නැහැ.

</details>

[← Contents](README.md) · [Previous lesson](lesson-04-advanced-types.md) · [Next lesson](lesson-06-advanced-object-types.md)
