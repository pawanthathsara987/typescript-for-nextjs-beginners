# Lesson 01 – Introduction to Generics: Practical

[← Practicals](../README.md) · [Theory](../../../docs/phase-03-real-projects/lesson-01-generics.md)

## ඔබගේ කාර්යය

1. Product (id, name, price) සහ Customer (id, name, email) types සාදන්න.
2. getFirstItem<T> function එකෙන් පළමු element එක ලබාගන්න.
3. Laptop 1200, Smartphone 800; John Doe සහ Jane Smith sample arrays යොදන්න.
4. ApiResponse<T> type එකෙන් product සහ customer responses සාදන්න.
5. පළමු product/customer නම්, empty list case, response messages සහ counts print කරන්න.

Hint: optional chaining සහ nullish coalescing භාවිත කරන්න.

## Files

- `starter.ts` — TODO කොටස් ඔබම සම්පූර්ණ කරන්න.
- `solution.ts` — උත්සාහ කළ පසු reference solution එක බලන්න.
- `expected-output.txt` — sample data සඳහා අපේක්ෂිත output එක.

පුද්ගලික practice එක වෙනම කරන්න අවශ්‍ය නම් `practice/phase-03/GenericDataManager.ts` යන නම භාවිත කරන්න.

## Compile and run (repository root)

```bash
npx tsc -p practicals/phase-03/tsconfig.json
node dist/practicals/phase-03/lesson-01-generic-data-manager/starter.js
# Reference solution:
node dist/practicals/phase-03/lesson-01-generic-data-manager/solution.js
```

Starter එක මුලදී compile වුණත් TODO නිසා අපේක්ෂිත output එක ලැබෙන්නේ නැහැ. ඒ කොටස් සම්පූර්ණ කර නැවත compile කරන්න. Error එකක් ඇත්නම් එය නිවැරදි කර පසුව run කරන්න.
