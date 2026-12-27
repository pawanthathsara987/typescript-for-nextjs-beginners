# Practical 05 – Layouts and Nested Layouts

[← Phase 05 practicals](../README.md) · [Lesson notes](../../../docs/phase-05-nextjs/lesson-05-layouts.md)

## ඔබගේ කාර්යය

Tutorial එකේ Navbar.tsx, Footer.tsx, RootLayout, Sidebar.tsx සහ DashboardLayout නිර්මාණය කරනවා. Lesson 03 Dashboard pages භාවිත කරන්න.

Admin practical:
1. src/components/AdminSidebar.tsx: Overview (/admin), Users (/admin/users), Reports (/admin/reports) links.
2. src/app/admin/layout.tsx: AdminSidebar + children, side-by-side.
3. src/app/admin/page.tsx: Total Users 120, Active Users 95.
4. src/app/admin/users/page.tsx: Pawan, Kamal, Nimal.
5. src/app/admin/reports/page.tsx: Monthly Report, Annual Report.
6. Browser එකෙන් routes තුනම check කරන්න. Home route එකට AdminSidebar පෙන්විය යුතු නැහැ.

## Starter files

- `src/app/admin/layout.tsx`
- `src/app/admin/page.tsx`
- `src/app/admin/reports/page.tsx`
- `src/app/admin/users/page.tsx`
- `src/components/AdminSidebar.tsx`

`starter/` යටතේ තිබෙන files වල TODO කොටස් ඔබම සම්පූර්ණ කරන්න. ඒවා අපේක්ෂිත output එක ලබාදීමට තවම සම්පූර්ණ නැහැ. ඔබගේ personal Next.js project එකේ අදාළ `src/` paths වලට copy කරන්න; කලින් ලියූ code review කර backup එකක් තබාගන්න.

## Reference solution files

- `src/app/admin/layout.tsx`
- `src/app/admin/page.tsx`
- `src/app/admin/reports/page.tsx`
- `src/app/admin/users/page.tsx`
- `src/app/dashboard/layout.tsx`
- `src/app/dashboard/page.tsx`
- `src/app/layout.tsx`
- `src/components/AdminSidebar.tsx`
- `src/components/Footer.tsx`
- `src/components/Navbar.tsx`
- `src/components/Sidebar.tsx`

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
