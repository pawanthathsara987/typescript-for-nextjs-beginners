# Practical 06 – Navigation – Link and useRouter

[← Phase 05 practicals](../README.md) · [Lesson notes](../../../docs/phase-05-nextjs/lesson-06-navigation.md)

## ඔබගේ කාර්යය

Tutorial examples include /products list+dynamic links, /login demo and active Navbar.

1. src/app/students/page.tsx – students list display කරන්න; View Details href template literal එකෙන් build කරන්න.
2. src/app/students/[id]/page.tsx – Back to Students link එකක් එකතු කරන්න (Link import අමතක කරන්න එපා).
3. src/components/StudentNavigation.tsx – Go to Students සහ Go to Dashboard buttons; useRouter, router.push.
4. StudentNavigation list page එක තුළ render කරන්න.
5. Navbar.tsx – Students link එක සහ exact/nested active styling.
6. Test /students, /students/1, /dashboard සහ browser back button.
7. Login demo test: wrong credentials error; admin / 1234 route redirect. මෙය authentication නොවන බව මතක තබාගන්න.

## Starter files

- `src/app/students/[id]/page.tsx`
- `src/app/students/page.tsx`
- `src/components/Navbar.tsx`
- `src/components/StudentNavigation.tsx`

`starter/` යටතේ තිබෙන files වල TODO කොටස් ඔබම සම්පූර්ණ කරන්න. ඒවා අපේක්ෂිත output එක ලබාදීමට තවම සම්පූර්ණ නැහැ. ඔබගේ personal Next.js project එකේ අදාළ `src/` paths වලට copy කරන්න; කලින් ලියූ code review කර backup එකක් තබාගන්න.

## Reference solution files

- `src/app/login/page.tsx`
- `src/app/products/page.tsx`
- `src/app/students/[id]/page.tsx`
- `src/app/students/page.tsx`
- `src/components/Navbar.tsx`
- `src/components/StudentNavigation.tsx`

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
