# Practical 04 – Dynamic Routes and Route Parameters

[← Phase 05 practicals](../README.md) · [Lesson notes](../../../docs/phase-05-nextjs/lesson-04-dynamic-routes.md)

## ඔබගේ කාර්යය

1. src/app/students/[id]/page.tsx නමින් route එක create කරන්න. Shell command වල brackets quote කරන්න, නැත්නම් macOS zsh glob error ඇති විය හැකියි.
2. Student type සහ typed array එක හදන්න (sample data: Pawan/ICT, Kamal/Software Engineering, Nimal/Computer Science).
3. StudentPageProps සහ async component එක ලියන්න, await params භාවිත කරන්න.
4. find() මගින් Student සොයන්න. Number(id) භාවිත කරන්න.
5. ID, Name, Course display කරන්න. Invalid id එකක් නම් Student Not Found! පෙන්වන්න.
6. /students/1, /students/2, /students/3, /students/99 test කරන්න.
7. Supplementary examples: product detail route සහ multiple blog segments solutions දී ඇත.

## Starter files

- `src/app/students/[id]/page.tsx`
- `src/lib/students.ts`

`starter/` යටතේ තිබෙන files වල TODO කොටස් ඔබම සම්පූර්ණ කරන්න. ඒවා අපේක්ෂිත output එක ලබාදීමට තවම සම්පූර්ණ නැහැ. ඔබගේ personal Next.js project එකේ අදාළ `src/` paths වලට copy කරන්න; කලින් ලියූ code review කර backup එකක් තබාගන්න.

## Reference solution files

- `src/app/blog/[category]/[slug]/page.tsx`
- `src/app/products/[id]/page.tsx`
- `src/app/students/[id]/page.tsx`
- `src/lib/products.ts`
- `src/lib/students.ts`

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
