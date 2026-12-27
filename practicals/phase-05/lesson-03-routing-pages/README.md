# Practical 03 – Routing and Pages – App Router

[← Phase 05 practicals](../README.md) · [Lesson notes](../../../docs/phase-05-nextjs/lesson-03-routing-and-pages.md)

## ඔබගේ කාර්යය

Tutorial examples: /about, /projects සහ /contact සඳහා solution files දී ඇත. ඔබගේ main practical tasks:

1. src/app/services/page.tsx: Web Development, Mobile App Development, UI/UX Design, DevOps Consulting.
2. src/app/dashboard/page.tsx: Dashboard, Total Projects 5, Completed 3, Pending 2.
3. src/app/dashboard/settings/page.tsx: Account Settings, Profile Settings, Notification Settings.
4. Optional /dashboard/profile route එක සාදන්න.
5. සියලු URLs browser එකේ වෙන වෙනම test කරන්න.

## Starter files

- `src/app/dashboard/page.tsx`
- `src/app/dashboard/settings/page.tsx`
- `src/app/services/page.tsx`

`starter/` යටතේ තිබෙන files වල TODO කොටස් ඔබම සම්පූර්ණ කරන්න. ඒවා අපේක්ෂිත output එක ලබාදීමට තවම සම්පූර්ණ නැහැ. ඔබගේ personal Next.js project එකේ අදාළ `src/` paths වලට copy කරන්න; කලින් ලියූ code review කර backup එකක් තබාගන්න.

## Reference solution files

- `src/app/about/page.tsx`
- `src/app/contact/page.tsx`
- `src/app/dashboard/page.tsx`
- `src/app/dashboard/profile/page.tsx`
- `src/app/dashboard/settings/page.tsx`
- `src/app/projects/page.tsx`
- `src/app/services/page.tsx`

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
