# Practical 01 – Introduction & Environment Setup

[← Phase 05 practicals](../README.md) · [Lesson notes](../../../docs/phase-05-nextjs/lesson-01-introduction-environment-setup.md)

## ඔබගේ කාර්යය

1. Node.js/npm versions check කරන්න.
2. nextjs-learning project එක Lesson notes අනුව create කරන්න. දැනට තිබේ නම් එය භාවිත කරන්න.
3. Development server එක run කර default Next.js starter page එක browser එකෙන් බලන්න.
4. Optional: starter/src/app/page.tsx එක edit කර ඔබගේම welcome heading එකක් පෙන්වන්න. Reference solution එක minimal customized Next.js page එකක් (CLI-generated starter design එකේ copy එකක් නොවේ).
5. Development server නවත්වා production build එකක් සාදන්න.

## Starter files

- `src/app/page.tsx`

`starter/` යටතේ තිබෙන files වල TODO කොටස් ඔබම සම්පූර්ණ කරන්න. ඒවා අපේක්ෂිත output එක ලබාදීමට තවම සම්පූර්ණ නැහැ. ඔබගේ personal Next.js project එකේ අදාළ `src/` paths වලට copy කරන්න; කලින් ලියූ code review කර backup එකක් තබාගන්න.

## Reference solution files

- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/app/page.tsx`

`solution/` එකේ files path අනුව review කරන්න. මෙය පෙර lessons වල files මත ගොඩනඟන incremental example එකක්; මුළු project එකක් ලෙස solution folder එක run කරන්න බැහැ. Solution files සෘජුවම full [reference-app](../reference-app/README.md) එකටද එකතු කර තිබෙනවා. පරණ snapshot එකක code එක final app එකට overwrite නොකරන්න.

## Compile and run

Personal project එකේ root folder එක (package.json තිබෙන තැන) හෝ `reference-app` folder එක Terminal එකෙන් open කරන්න.

```bash
npm install
npm run dev
# Development server එක නවත්වා:
npm run build
```

Browser එකේ Vite නොව Next.js terminal එක පෙන්වන address එක භාවිත කරන්න; සාමාන්‍යයෙන් http://localhost:3000. [Expected behavior](expected-output.txt) සමඟ compare කරන්න.

Full reference app එකේ API routes වලට internet හෝ local fixture server අවශ්‍යයි. සම්පූර්ණ setup සඳහා [reference-app README](../reference-app/README.md) බලන්න.
