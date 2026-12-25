# Lesson 06 – Advanced Object Types: Practical

[← Practicals](../README.md) · [Theory](../../../docs/phase-03-real-projects/lesson-06-advanced-object-types.md)

## ඔබගේ කාර්යය

1. Product (id, name, price, category, inStock) සහ ProductKeys සාදන්න.
2. Product Manager, 1.0.0, maxProducts 100, darkMode true appConfig එකෙන් AppConfig සහ AppConfigKeys ලබාගන්න.
3. ProductName, ProductPrice, ProductStock, ProductValues (සියලු field types) සාදන්න; Keyboard, 8500, false test කරන්න.
4. BooleanFields<T> mapped type එකෙන් product flags සාදන්න (id/name/category true; price/inStock false).
5. MyPartial, MyRequired, MyReadonly වලට Customer example එකක් සාදන්න.
6. FormErrors<Product> තුළ name සහ price error messages තබා print කරන්න.

## Files

- `starter.ts` — TODO කොටස් ඔබම සම්පූර්ණ කරන්න.
- `solution.ts` — උත්සාහ කළ පසු reference solution එක බලන්න.
- `expected-output.txt` — sample data සඳහා අපේක්ෂිත output එක.

පුද්ගලික practice එක වෙනම කරන්න අවශ්‍ය නම් `practice/phase-03/AdvancedObjectTypes.ts` යන නම භාවිත කරන්න.

## Compile and run (repository root)

```bash
npx tsc -p practicals/phase-03/tsconfig.json
node dist/practicals/phase-03/lesson-06-advanced-object-types/starter.js
# Reference solution:
node dist/practicals/phase-03/lesson-06-advanced-object-types/solution.js
```

Starter එක මුලදී compile වුණත් TODO නිසා අපේක්ෂිත output එක ලැබෙන්නේ නැහැ. ඒ කොටස් සම්පූර්ණ කර නැවත compile කරන්න. Error එකක් ඇත්නම් එය නිවැරදි කර පසුව run කරන්න.
