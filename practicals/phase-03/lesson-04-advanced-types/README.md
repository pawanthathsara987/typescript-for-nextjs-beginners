# Lesson 04 – Type Assertions and Advanced Types: Practical

[← Practicals](../README.md) · [Theory](../../../docs/phase-03-real-projects/lesson-04-advanced-types.md)

## ඔබගේ කාර්යය

1. Product type සහ Laptop 150000, Electronics unknown data එක සාදන්න; දන්නා sample එකට as Product භාවිත කරන්න.
2. isProduct type guard එකෙන් valid sample එක සහ invalid object එක check කරන්න.
3. "250000" Number() මගින් convert කර typeof සහ invalid conversion test කරන්න.
4. processData(data: unknown) මගින් Laptop uppercase, 500 double, true, array එකක් සහ null test කරන්න.
5. throwError(): never එකක් හදා try/catch තුළ call කරන්න.
6. PaymentStatus union එකේ pending/success/failed cases සඳහා string return කරන exhaustive function එකක් ලියා cases තුන test කරන්න.

## Files

- `starter.ts` — TODO කොටස් ඔබම සම්පූර්ණ කරන්න.
- `solution.ts` — උත්සාහ කළ පසු reference solution එක බලන්න.
- `expected-output.txt` — sample data සඳහා අපේක්ෂිත output එක.

පුද්ගලික practice එක වෙනම කරන්න අවශ්‍ය නම් `practice/phase-03/AdvancedTypes.ts` යන නම භාවිත කරන්න.

## Compile and run (repository root)

```bash
npx tsc -p practicals/phase-03/tsconfig.json
node dist/practicals/phase-03/lesson-04-advanced-types/starter.js
# Reference solution:
node dist/practicals/phase-03/lesson-04-advanced-types/solution.js
```

Starter එක මුලදී compile වුණත් TODO නිසා අපේක්ෂිත output එක ලැබෙන්නේ නැහැ. ඒ කොටස් සම්පූර්ණ කර නැවත compile කරන්න. Error එකක් ඇත්නම් එය නිවැරදි කර පසුව run කරන්න.
