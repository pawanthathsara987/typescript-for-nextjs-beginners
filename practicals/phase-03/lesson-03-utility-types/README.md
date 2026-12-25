# Lesson 03 – Utility Types: Practical

[← Practicals](../README.md) · [Theory](../../../docs/phase-03-real-projects/lesson-03-utility-types.md)

## ඔබගේ කාර්යය

Product dashboard එකකට utility types හදන්න.

1. Product: id, name, price, description, category.
2. UpdateProduct = Partial<Product>; price 125000.
3. User: id, name, email?, phone?; CompleteUser = Required<User> සහ sample object එකක්.
4. ProductSummary = Pick (id, name, price); CreateProduct = Omit (id).
5. ReadonlyProduct එකක් සාදා assignment error එකක් test කරන්න (පසුව comment කරන්න).
6. ProductCount = Record<Category, number>; Electronics 25, Clothing 40, Food 15.
7. සියලු objects print කරන්න.

## Files

- `starter.ts` — TODO කොටස් ඔබම සම්පූර්ණ කරන්න.
- `solution.ts` — උත්සාහ කළ පසු reference solution එක බලන්න.
- `expected-output.txt` — sample data සඳහා අපේක්ෂිත output එක.

පුද්ගලික practice එක වෙනම කරන්න අවශ්‍ය නම් `practice/phase-03/UtilityTypes.ts` යන නම භාවිත කරන්න.

## Compile and run (repository root)

```bash
npx tsc -p practicals/phase-03/tsconfig.json
node dist/practicals/phase-03/lesson-03-utility-types/starter.js
# Reference solution:
node dist/practicals/phase-03/lesson-03-utility-types/solution.js
```

Starter එක මුලදී compile වුණත් TODO නිසා අපේක්ෂිත output එක ලැබෙන්නේ නැහැ. ඒ කොටස් සම්පූර්ණ කර නැවත compile කරන්න. Error එකක් ඇත්නම් එය නිවැරදි කර පසුව run කරන්න.
