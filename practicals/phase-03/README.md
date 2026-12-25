# Phase 03 – Advanced TypeScript Practicals

[Theory lessons](../../docs/phase-03-real-projects/README.md)

## Exercises

- [01 – Introduction to Generics](lesson-01-generic-data-manager/README.md)
- [02 – Generic Constraints and Defaults](lesson-02-generic-constraints/README.md)
- [03 – Utility Types](lesson-03-utility-types/README.md)
- [04 – Type Assertions and Advanced Types](lesson-04-advanced-types/README.md)
- [05 – Enums](lesson-05-enums/README.md)
- [06 – Advanced Object Types](lesson-06-advanced-object-types/README.md)
- [07 – Modules and Type Imports](lesson-07-modular-product-management/README.md)

## Setup (macOS / repository root)

දැනට තිබෙන package.json/package-lock.json සහ Node.js 22+ setup එක භාවිත කරන්න. First install එක සඳහා lockfile තිබේ නම් npm ci යොදන්න.

```bash
npm ci
npx tsc -p practicals/phase-03/tsconfig.json --noEmit
npx tsc -p practicals/phase-03/tsconfig.json
```

Phase 03 සඳහා වෙනම compiler configuration එකක් දී තිබෙනවා. Existing root tsconfig.json එක වෙනස් නොකරයි. noUncheckedIndexedAccess enable කර ඇති නිසා array element නොතිබීම සලකා බලන්න.

## Run solutions

```bash
node dist/practicals/phase-03/lesson-01-generic-data-manager/solution.js
node dist/practicals/phase-03/lesson-02-generic-constraints/solution.js
node dist/practicals/phase-03/lesson-03-utility-types/solution.js
node dist/practicals/phase-03/lesson-04-advanced-types/solution.js
node dist/practicals/phase-03/lesson-05-enums/solution.js
node dist/practicals/phase-03/lesson-06-advanced-object-types/solution.js
node dist/practicals/phase-03/lesson-07-modular-product-management/solution/main.js
```

## Verify all examples

```bash
bash practicals/phase-03/verify.sh
```

මෙය compile කර solutions හත run කරනවා; expected-output.txt එකට output එක ගැලපෙනවාද diff මගින් check කරනවා. Starter files ද compile වෙනවා, නමුත් TODOs සම්පූර්ණ කිරීමට පෙර ඒවාට expected output එක අදාළ නැහැ. Existing npm run check/build scripts වෙනස් කර නැහැ; ඒවා root tsconfig එකේ include list එක පමණක් check කරනවා.
