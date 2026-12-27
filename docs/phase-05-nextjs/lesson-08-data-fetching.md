# Phase 05 – Lesson 08: Data Fetching in Next.js

[← Phase 05](README.md) · [Previous lesson](lesson-07-server-client-components.md)

## Learning outcomes

- Fetch API data in Server and Client Components.
- Use typed responses, runtime checks and error states.
- Create loading and error boundaries and dynamic user details.
- Configure explicit data caching/revalidation.

## 1. Data fetching

Real application එකක products/users data API හෝ database එකකින් ලැබෙනවා. fetch() HTTP request එකක් යවා Promise එකක් return කරනවා. async/await මගින් response එක resolve කර response.json() මගින් JSON parse කරන්න පුළුවන්.

```tsx
type Product = { id: number; title: string; price: number; description: string };
type ProductResponse = { products: Product[] };

export default async function ProductsPage() {
  const response = await fetch("https://dummyjson.com/products", { cache: "no-store" });
  if (!response.ok) throw new Error("Failed to fetch products");
  const data: ProductResponse = await response.json();
  return <ul>{data.products.map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}
```

HTTP 404/500 නිසා fetch() අනිවාර්යයෙන් reject වෙන්නේ නැහැ. response.ok check කරන්න. Type annotation එක runtime JSON validate කරන්නේ නැහැ; actual solution එක unknown + type guards භාවිත කර shape check කරනවා. DummyJSON public test API එකක්; output කාලය අනුව වෙනස් විය හැකියි.

## 2. Server vs client fetching

Server Component එකේ async function එක තුළ fetch කරන්න පුළුවන්. useEffect අවශ්‍ය නැහැ. Client Component එකේ request browser side සිදු කළ හැකියි; useEffect, state සහ abort cleanup භාවිත කරන්න.

```tsx
"use client";
// Inside a component (setProducts, setError, setLoading are state setters):
useEffect(() => {
  const controller = new AbortController();
  async function load() {
    try {
      const response = await fetch("https://dummyjson.com/products", { signal: controller.signal });
      if (!response.ok) throw new Error("Request failed");
      const data = await response.json();
      if (!controller.signal.aborted) setProducts(data.products);
    } catch {
      if (!controller.signal.aborted) setError("Unable to load products.");
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }
  void load();
  return () => controller.abort();
}, []);
```

Snippet එක standalone file එකක් නොවේ; complete imports, state declarations සහ runtime shape checks solution file එකේ තිබෙනවා. Cleanup එක unmount වෙද්දී pending request abort කරනවා. Loading/Error/Success states display කරන්න.

## 3. loading.tsx සහ error.tsx

```text
src/app/api-products/
├── page.tsx
├── loading.tsx
└── error.tsx
```

loading.tsx route content suspend වන විට fallback UI ලබාදෙනවා. Request ඉතා වේගවත් නම් එය නොපෙනෙන්න පුළුවන්. error.tsx unexpected render errors සඳහා boundary fallback UI එකක්; Client Component එකක් විය යුතුයි.

```tsx
"use client";

type Props = { error: unknown; reset: () => void; retry?: () => void };
export default function ErrorPage({ reset, retry }: Props) {
  return (
    <main>
      <h1>Something went wrong!</h1>
      <button onClick={() => (retry ?? reset)()}>Try Again</button>
    </main>
  );
}
```

Lesson එකේ reset() භාවිත කළා. Next.js 16.3+ වල retry() මගින් request/re-render නැවත උත්සාහ කළ හැකි නිසා package එක එය භාවිත කරනවා (reset fallback එක තබා ඇත). Actual error stack හෝ private API message UI එකට display නොකරන්න.

## 4. Caching and revalidation

Server-side fetch options explicitly specify කරන්න. මේ examples Cache Components disabled (traditional App Router caching model) සඳහා.

| Option | Simple meaning |
| --- | --- |
| cache: "force-cache" | Cached response එක නැවත භාවිත කිරීමට ඉඩ දෙයි |
| cache: "no-store" | Next.js Data Cache එක භාවිත නොකරයි |
| next: { revalidate: 60 } | Cache lifetime තත්පර 60 දක්වා නියම කර revalidation සඳහා අවස්ථාව ලබාදෙයි |

```tsx
await fetch("https://dummyjson.com/users", { next: { revalidate: 60 } });
```

Revalidate: 60 කියන්නේ හැම තත්පර 60කටම timer එකකින් request එකක් යවනවා කියන එක නොවෙයි. Subsequent requests සහ cache status අනුව refresh වෙනවා; stale data එකක් මුලින් serve විය හැකියි. no-store සමඟ positive revalidate එක එකවර දෙන්න එපා. Default fetch behavior version/rendering mode අනුව වෙනස් විය හැකියි. Cached public data හා private user-specific data වෙනම සලකා බලන්න.

## 5. User Management practical

User type: id, firstName, lastName, email, age, phone. UserResponse: users array. /users list එක cached fetch (60s) මගින් ලබාගන්න. Link href={`/users/${user.id}`} මගින් dynamic detail page එකට යන්න.

users/[id]/page.tsx එකේ await params → request /users/:id → HTTP 404 නම් notFound() → වෙනත් failures නම් throw → valid data render කරන්න. not-found.tsx file එක custom missing UI එකක් ලබාදෙනවා (streamed response එකේ HTTP status එක 200 විය හැකියි). Invalid path input validate කර URL encode කරන්න.

Reference solution එක lib/api-types.ts සහ lib/api.ts files වල reusable types, shape guards, fetching functions වෙන් කරලා තියෙනවා. Public test data පමණක් භාවිත කරනවා. Real users සඳහා privacy, authentication සහ authorization අවශ්‍යයි.

Official references: [fetch API](https://nextjs.org/docs/app/api-reference/functions/fetch), [loading](https://nextjs.org/docs/app/api-reference/file-conventions/loading), [error](https://nextjs.org/docs/app/api-reference/file-conventions/error), [notFound](https://nextjs.org/docs/app/api-reference/functions/not-found).

## Common mistakes & revision

- Server page එකට useEffect අනිවාර්ය යැයි නොසිතන්න.
- HTTP failure එකට response.ok check කරන්න.
- JSON data එක type annotation කළ පමණින් runtime safe නොවේ.
- 404 සහ other errors වෙන වෙනම handle කරන්න.
- Revalidate timer එකක් නොවේ; no-store සහ positive revalidation එකට යොදන්න එපා.
- Live API එකේ data/build success internet availability මත රඳා පවතී. Offline fixture guide එක භාවිත කළ හැකියි.

## Practical

[Practical guide, starter code and solution](../../practicals/phase-05/lesson-08-user-management-api/README.md). මුලින් ඔබම උත්සාහ කරන්න. ඉන්පසු reference solution එක සමඟ compare කරන්න.

## Knowledge check – MCQs

1. fetch() returns: A. Promise B. number C. React component
2. Server component fetch requires useEffect? A. Yes B. No
3. Loading UI file? A. wait.ts B. loading.tsx C. loading.json
4. error.tsx requires? A. use client B. use server C. neither
5. Which bypasses Next Data Cache? A. force-cache B. no-store C. revalidate: 60
6. revalidate 60 represents: A. 60 seconds B. 60 ms C. 60 minutes
7. Which checks HTTP success? A. response.data B. response.ok C. response.json
8. What handles a missing user? A. map() B. notFound() C. useState()

<details>
<summary>Answers</summary>

1. A — asynchronous result එක.
2. B — server-side async function එකෙන් fetch කළ හැකියි.
3. B — special loading boundary file එක.
4. A — error boundary interactive client component එක.
5. B — Data Cache භාවිත නොකරයි.
6. A — cache lifetime එක seconds වලින්.
7. B — success status (2xx) දැක්වේ.
8. B — missing resource එක Next.js not-found UI වෙත යොමු කරයි.

</details>

[← Phase 05](README.md) · [Previous lesson](lesson-07-server-client-components.md)
