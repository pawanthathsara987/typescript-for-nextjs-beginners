# Phase 05 – Next.js Practicals

[Theory notes](../../docs/phase-05-nextjs/README.md)

සියලු practical exercises සඳහා starter source files, reference solution files, expected-output සහ instructions දී තිබෙනවා. ඔබේ personal practice files GitHub එකට commit කිරීම අවශ්‍ය නැහැ; මෙහි official course exercises සහ reference answers පමණක් publish කරන්න.

## Exercises

- [01 – Introduction & Environment Setup](lesson-01-environment-setup/README.md)
- [02 – Next.js Project Structure](lesson-02-project-structure/README.md)
- [03 – Routing and Pages – App Router](lesson-03-routing-pages/README.md)
- [04 – Dynamic Routes and Route Parameters](lesson-04-dynamic-student-details/README.md)
- [05 – Layouts and Nested Layouts](lesson-05-admin-layout/README.md)
- [06 – Navigation – Link and useRouter](lesson-06-student-navigation/README.md)
- [07 – Server Components vs Client Components](lesson-07-hotel-booking/README.md)
- [08 – Data Fetching in Next.js](lesson-08-user-management-api/README.md)

## Choose how to practice

- **Individual lessons:** starter/ එකේ TODOs ඔබේ personal Next.js project එකට copy කරලා complete කරන්න (පෙර lesson code අවශ්‍ය නම් පළමුව එය තබන්න). solution/ එකේ paths අනුව reference answer එක බලන්න.
- **All solutions in one app:** [reference-app](reference-app/README.md) එකේ සියලු lesson solutions එකට merge කර තිබෙනවා. එය පමණක් full runnable project එකක් ලෙස npm install/run කරන්න.

Lesson solution/ folders incremental source snapshots වේ. Root package.json හෝ tsconfig.json එකෙන් Next.js compile කරන්න එපා. Reference app එකට තමන්ගේම package.json, lockfile, tsconfig.json සහ next.config.ts තිබෙනවා. Existing phases වෙනස් නොකරයි.

## Run reference app

```bash
cd practicals/phase-05/reference-app
npm ci
npm run dev
```

Then visit http://localhost:3000. API-backed routes සඳහා internet access අවශ්‍යයි, නැත්නම් included local fixture server භාවිත කරන්න.

## Verify all reference solutions

```bash
cd practicals/phase-05/reference-app
npm ci
npm run verify
# Optional browser tests:
npx playwright install chromium
npm run verify -- --browser
```

Verify script එක local test API එක සමඟ type-check, production build සහ route/optional browser checks කරයි. Actual live DummyJSON data test නොකරයි. Details: [reference app README](reference-app/README.md).
