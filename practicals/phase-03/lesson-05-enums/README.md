# Lesson 05 – Enums: Practical

[← Practicals](../README.md) · [Theory](../../../docs/phase-03-real-projects/lesson-05-enums.md)

## ඔබගේ කාර්යය

1. OrderPriority numeric enum (Low, Medium, High, Urgent) සාදන්න.
2. OrderStatus (Pending, Processing, Shipped, Delivered, Cancelled) සහ PaymentMethod (Card, BankTransfer, CashOnDelivery) string enums සාදන්න.
3. Order type එකේ id, customerName, total, priority, status, paymentMethod තබන්න.
4. displayOrder function එකෙන් readable labels පෙන්වන්න.
5. getOrderStatus switch function එකෙන් status message return කරන්න.
6. John Doe (101, 250.75, High/Processing/Card), Jane Smith (102, 150.50, Medium/Shipped/BankTransfer), David (103, 3500, Low/Pending/CashOnDelivery) test කරන්න.

## Files

- `starter.ts` — TODO කොටස් ඔබම සම්පූර්ණ කරන්න.
- `solution.ts` — උත්සාහ කළ පසු reference solution එක බලන්න.
- `expected-output.txt` — sample data සඳහා අපේක්ෂිත output එක.

පුද්ගලික practice එක වෙනම කරන්න අවශ්‍ය නම් `practice/phase-03/Enums.ts` යන නම භාවිත කරන්න.

## Compile and run (repository root)

```bash
npx tsc -p practicals/phase-03/tsconfig.json
node dist/practicals/phase-03/lesson-05-enums/starter.js
# Reference solution:
node dist/practicals/phase-03/lesson-05-enums/solution.js
```

Starter එක මුලදී compile වුණත් TODO නිසා අපේක්ෂිත output එක ලැබෙන්නේ නැහැ. ඒ කොටස් සම්පූර්ණ කර නැවත compile කරන්න. Error එකක් ඇත්නම් එය නිවැරදි කර පසුව run කරන්න.
