# Practical 08 – Data Fetching in Next.js

[← Phase 05 practicals](../README.md) · [Lesson notes](../../../docs/phase-05-nextjs/lesson-08-data-fetching.md)

## ඔබගේ කාර්යය

Tutorial examples: /api-products (server fetch, loading, error), /client-products (client fetch + abort cleanup).

User practical:
1. src/lib/api-types.ts – User සහ UserResponse types; id number, firstName/lastName/email/phone string, age number.
2. src/lib/api.ts – getUsers() සහ getUser(id), fetch + error checks; next: { revalidate: 60 }.
3. src/app/users/page.tsx – Server Component, names and email, View Details links.
4. src/app/users/[id]/page.tsx – await params, fetch individual user, show name/email/age/phone, handle 404 via notFound().
5. src/app/users/loading.tsx – Loading Users...; error.tsx – friendly error and Try Again button; not-found.tsx – User Not Found!
6. /users, /users/1 සහ /users/999999 test කරන්න.
7. Sample offline fixture එකෙන් deterministic response test කළ හැකියි; [reference app](../reference-app/README.md) බලන්න. Live endpoint https://dummyjson.com/users. Actual names, counts, prices වෙනස් විය හැකියි.

## Starter files

- `src/app/users/[id]/page.tsx`
- `src/app/users/error.tsx`
- `src/app/users/loading.tsx`
- `src/app/users/not-found.tsx`
- `src/app/users/page.tsx`
- `src/lib/api-types.ts`
- `src/lib/api.ts`

`starter/` යටතේ තිබෙන files වල TODO කොටස් ඔබම සම්පූර්ණ කරන්න. ඒවා අපේක්ෂිත output එක ලබාදීමට තවම සම්පූර්ණ නැහැ. ඔබගේ personal Next.js project එකේ අදාළ `src/` paths වලට copy කරන්න; කලින් ලියූ code review කර backup එකක් තබාගන්න.

## Reference solution files

- `src/app/api-products/error.tsx`
- `src/app/api-products/loading.tsx`
- `src/app/api-products/page.tsx`
- `src/app/client-products/page.tsx`
- `src/app/users/[id]/page.tsx`
- `src/app/users/error.tsx`
- `src/app/users/loading.tsx`
- `src/app/users/not-found.tsx`
- `src/app/users/page.tsx`
- `src/lib/api-types.ts`
- `src/lib/api.ts`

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
