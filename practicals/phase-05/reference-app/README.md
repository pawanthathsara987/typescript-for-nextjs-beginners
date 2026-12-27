# Phase 05 – Runnable Next.js Reference Application

මෙම project එකේ Phase 05 පාඩම් අටේම examples සහ practical reference solutions එකට එකතු කර තිබෙනවා. මෙය ඔබගේ personal nextjs-learning project එකට වෙනස් එකක්. Existing React project එක overwrite කරන්න එපා.

## Requirements

- Node.js 22+ (tested with Node 24).
- npm.
- Next.js 16.5.3, React 19.3.1, TypeScript 5.9.3, Tailwind CSS 4.
- Internet access to install dependencies. Live data සඳහා DummyJSON API access හෝ local fixture.

Package lockfile එක භාවිතයෙන් versions reproduce කළ හැකියි.

## Run with live public test data

Reference app root (මෙම README සහ package.json තිබෙන directory) එකෙන්:

```bash
npm ci
npm run dev
```

http://localhost:3000 open කරන්න. Terminal එක වෙනත් port එකක් පෙන්නුවොත් එය භාවිත කරන්න. Default data source https://dummyjson.com වේ.

```bash
# After stopping dev with Ctrl+C
npm run check
npm run build
npm run start
```

Live production build එකේ static/cached routes සඳහා build time API calls සිදු විය හැකියි; DummyJSON unavailable නම් build fail විය හැකියි. එවිට පහත local fixture method භාවිත කරන්න.

## All routes

| Lesson | Open path(s) | What to verify |
| --- | --- | --- |
| 01–02 | / | Welcome / learning goals (final home page from lesson 02) |
| 03 | /about, /projects, /contact, /services | Fixed pages |
| 03–05 | /dashboard, /dashboard/profile, /dashboard/settings | Nested pages, sidebar |
| 04 | /products/1, /products/99 | Dynamic product / missing message |
| 04 | /students/2, /students/99 | Dynamic student / missing message |
| 04 | /blog/technology/nextjs-introduction | Multiple params |
| 05 | /admin, /admin/users, /admin/reports | Admin layout |
| 06 | /products, /students | Dynamic links, active navbar |
| 06 | /login | Demo admin / 1234 redirects to /dashboard (not authentication) |
| 07 | /server-demo, /client-demo | Server/client differences |
| 07 | /shop, /hotel | Quantity/nights and total |
| 08 | /api-products, /client-products | Server/client fetch |
| 08 | /users, /users/1, /users/999999 | API listing, detail, missing user |

Static demo product prices LKR වලින්, DummyJSON API prices USD ලෙස display කරනවා. Sample users/products fictional test data වේ.

## Run using a local API fixture

Live API එක මත රඳා නොසිට deterministic sample data බලන්න. Reference app root එකේ Terminal දෙකක් විවෘත කරන්න.

Terminal 1:

```bash
npm run fixture
```

Terminal 2 (macOS/Linux):

```bash
DUMMYJSON_BASE_URL=http://127.0.0.1:3211 NEXT_PUBLIC_DUMMYJSON_BASE_URL=http://127.0.0.1:3211 npm run dev
```

Local fixture server එක /products, /users සහ /users/:id routes ලබාදෙනවා. Client-side origin එකට fixture test CORS headers තිබෙනවා. It binds only to loopback and is not a production service. Browser එකේ /api-products, /client-products සහ /users inspect කරන්න.

For a production build backed by the fixture, keep Terminal 1 running and use:

```bash
export DUMMYJSON_BASE_URL=http://127.0.0.1:3211
export NEXT_PUBLIC_DUMMYJSON_BASE_URL=http://127.0.0.1:3211
npm run build
npm run start
```

NEXT_PUBLIC_* variables build time browser bundle එකට ඇතුළත් විය හැකි බැවින් secrets දාන්න එපා. Fixture build එක public deployment සඳහා භාවිත නොකරන්න; live API mode එකට නැවත build කරන්න.

## Automated verification

```bash
# All eight cumulative solution snapshots, build and actual HTTP routes:
npm run verify

# Additional browser tests (one-time browser installation):
npx playwright install chromium
npm run verify -- --browser
```

Verify script එක fixture server start කර, real Next.js/React type declarations සමඟ lesson snapshots 8 check කර, production build/start කර route outputs assert කරනවා. Browser tests enable කළ විට client counter, hotel/product quantities, navigation, demo login, client API errors සහ server retry test කරනවා. Ports 3211/3212 නිදහස් විය යුතුයි; FIXTURE_PORT/TEST_PORT variables මගින් වෙනස් කළ හැකියි. Browser install කර නොමැති නම් HTTP-only verification භාවිත කරන්න. A system Chromium executable can be supplied through BROWSER_EXECUTABLE.

## Implementation notes

- Runtime API shape checks added to the examples to avoid treating type annotations as validation.
- Shared data modules keep student/product data consistent between list and detail pages.
- Traditional fetch Data Cache examples use cacheComponents: false. Users list/details use 60-second revalidation; server products use no-store.
- Error boundary prioritizes retry() on Next.js 16.3+ and has reset() fallback.
- Login is strictly a navigation demo; no authentication, route protection, database or CRUD backend is included.
- The missing Product/Student pages intentionally return a custom heading as taught; the API user route uses notFound().
- The optional testing fixture and test scripts do not ship production user data.
- Do not commit .next/, node_modules/, *.tsbuildinfo, actual .env files or your personal practice folder.

[← Practical index](../README.md) · [Lesson notes](../../../docs/phase-05-nextjs/README.md)

## Verification record

[Verification results](testing/verification-results.txt) — 8 lesson type checks, production build and 28 HTTP route checks passed. Browser tests are supplied but were not executed successfully in the preparation environment because Chromium was unavailable. Run them locally using the commands above.
