# Practical 02 – Next.js Project Structure

[← Phase 05 practicals](../README.md) · [Lesson notes](../../../docs/phase-05-nextjs/lesson-02-project-structure.md)

## ඔබගේ කාර්යය

1. src/app/page.tsx open කරන්න.
2. Heading: My Next.js Learning Journey.
3. About Me section: I am learning Next.js with TypeScript and React.
4. My Learning Goals list: Master Next.js, Build Full Stack Applications, Learn Backend Development, Learn DevOps.
5. Browser එකේ / route පරීක්ෂා කරන්න. CSS classes optional; functionality මුලින්.

## Starter files

- `src/app/page.tsx`

`starter/` යටතේ තිබෙන files වල TODO කොටස් ඔබම සම්පූර්ණ කරන්න. ඒවා අපේක්ෂිත output එක ලබාදීමට තවම සම්පූර්ණ නැහැ. ඔබගේ personal Next.js project එකේ අදාළ `src/` paths වලට copy කරන්න; කලින් ලියූ code review කර backup එකක් තබාගන්න.

## Reference solution files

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
