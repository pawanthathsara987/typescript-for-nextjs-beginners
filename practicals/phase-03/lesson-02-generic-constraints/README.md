# Lesson 02 – Generic Constraints and Defaults: Practical

[← Practicals](../README.md) · [Theory](../../../docs/phase-03-real-projects/lesson-02-generic-constraints.md)

## ඔබගේ කාර්යය

1. Product (id, name, price, category), Customer (id, name, email) types සාදන්න.
2. displayDetails<T extends { id: number; name: string }> මගින් ID හා Name print කරන්න.
3. getProperty<T, K extends keyof T> මගින් product name/price සහ customer email ලබාගන්න.
4. ApiResponse<T = string> මගින් default string, number 200 සහ Product responses සාදන්න.
5. Invalid key line එකක් comment ඉවත් කර error එක නිරීක්ෂණය කර නැවත comment කරන්න.

Sample: Laptop 150000 Electronics; Pawan, pawan@example.com.

## Files

- `starter.ts` — TODO කොටස් ඔබම සම්පූර්ණ කරන්න.
- `solution.ts` — උත්සාහ කළ පසු reference solution එක බලන්න.
- `expected-output.txt` — sample data සඳහා අපේක්ෂිත output එක.

පුද්ගලික practice එක වෙනම කරන්න අවශ්‍ය නම් `practice/phase-03/GenericConstraints.ts` යන නම භාවිත කරන්න.

## Compile and run (repository root)

```bash
npx tsc -p practicals/phase-03/tsconfig.json
node dist/practicals/phase-03/lesson-02-generic-constraints/starter.js
# Reference solution:
node dist/practicals/phase-03/lesson-02-generic-constraints/solution.js
```

Starter එක මුලදී compile වුණත් TODO නිසා අපේක්ෂිත output එක ලැබෙන්නේ නැහැ. ඒ කොටස් සම්පූර්ණ කර නැවත compile කරන්න. Error එකක් ඇත්නම් එය නිවැරදි කර පසුව run කරන්න.
