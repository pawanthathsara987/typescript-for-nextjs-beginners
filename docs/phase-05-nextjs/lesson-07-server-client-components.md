# Phase 05 – Lesson 07: Server Components vs Client Components

[← Phase 05](README.md) · [Previous lesson](lesson-06-navigation.md) · [Next lesson](lesson-08-data-fetching.md)

## Learning outcomes

- Explain where Server and Client Components execute.
- Use the use client boundary and typed props.
- Combine server-rendered content with interactive React state.

## 1. Server and Client

App Router pages/layouts සාමාන්‍යයෙන් Server Components. Server Component logic server එකේ ක්‍රියාත්මක වෙනවා; component code browser bundle එකට යවන්න අවශ්‍ය නැහැ. Database access හෝ private credentials server එකේම තබන්න. Data browser වෙත props හෝ output එකෙන් යැව්වොත් එය userට දැකිය හැකි බව මතක තබාගන්න.

Client Components අවශ්‍ය වන්නේ state, event handlers, effects හෝ browser APIs සඳහා. Initial render එක server HTML ලෙසත් ලැබිය හැකියි; hydration එකෙන් browser-side interactivity සම්බන්ධ වෙනවා.

| Server | Client |
| --- | --- |
| Default | Client boundary needed |
| Direct database access possible | No direct private DB access |
| async data fetching | Browser fetching possible |
| No useState/useEffect | useState/useEffect |
| Render UI | Interactive UI |

## 2. Server component demo

```tsx
export default function ServerDemoPage() {
  console.log("Server Component executed");
  return <h1>Hello from the Server!</h1>;
}
```

Server terminal logs inspect කරන්න. Development tooling browser console එකටත් forwarded logs පෙන්විය හැකියි. Static build එකේ server component build time එකේ ක්‍රියාත්මක විය හැකියි.

## 3. Client component demo

```tsx
"use client";
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(previous => previous + 1)}>Count: {count}</button>;
}
```

"use client" imports වලට පෙර file එකේ ඉහළින් ලියන්න. Client boundary එක යටතේ import වන browser-compatible modules client bundle එකට ඇතුළත් විය හැකියි. හැම interactive child file එකකටම directive එක නැවත අවශ්‍ය නොවුණත්, explicit boundary file එකට දාන්න.

## 4. Combine components

Server page එක product details ලබාගන්නවා. QuantitySelector client component එකට price prop එක පමණක් pass කරනවා.

```tsx
// Inside server page
<QuantitySelector price={150000} />
```

```tsx
// Inside QuantitySelector client component
const [quantity, setQuantity] = useState(1);
const total = price * quantity;
const increase = () => setQuantity(previous => previous + 1);
const decrease = () => setQuantity(previous => Math.max(1, previous - 1));
```

Total එක වෙනම State එකක් ලෙස තබන්න අවශ්‍ය නැහැ. Current quantity සහ price මගින් derive කරන්න.

## 5. Serializable props

String, number, boolean සහ serializable objects සාමාන්‍යයෙන් pass කළ හැකියි. Ordinary event handler function එකක් Server Component එකෙන් Client boundary එකට යවන්න බැහැ. Server Functions වැනි විශේෂ exceptions ඉදිරියේදී ඉගෙන ගන්නවා.

Hotel booking practical එකෙන් server Room data + client BookingCalculator එක combine කරනවා. Nights state එක 1 සිට පටන් ගන්නවා. Total booking price = pricePerNight × nights.

Official reference: [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components).

## Common mistakes & revision

- useState/useEffect/onClick භාවිත කර server component එකක් ලෙස තැබීම වැරදියි.
- Whole app එකම use client බවට පත් නොකර අවශ්‍ය කොටස පමණක් client boundary එකක් කරන්න.
- Browser-only APIs server rendering අතර direct access නොකරන්න.
- Private API keys, tokens සහ database credentials client props හරහා යවන්න එපා.
- Quantity/nights 1 ට අඩු නොවීමට Math.max සහ disabled button දෙකම භාවිත කළ හැකියි.

## Practical

[Practical guide, starter code and solution](../../practicals/phase-05/lesson-07-hotel-booking/README.md). මුලින් ඔබම උත්සාහ කරන්න. ඉන්පසු reference solution එක සමඟ compare කරන්න.

## Knowledge check – MCQs

1. Pages default to: A. Client B. Server C. CSS
2. Which handles useState? A. Server B. Client C. Database
3. Server to Client numeric prop allowed? A. Yes B. No
4. Where keep private database credentials? A. Browser B. localStorage C. Server
5. Best composition for hotel price with +/- buttons? A. Server page and Client calculator B. Server only C. Client-only whole app

<details>
<summary>Answers</summary>

1. B — App Router default server environment.
2. B — state/event interaction client component එකේ.
3. A — number serializable value එකක්.
4. C — browser වෙත private secrets යැවිය යුතු නැහැ.
5. A — interactive කොටස පමණක් client bundle එකට යනවා.

</details>

[← Phase 05](README.md) · [Previous lesson](lesson-06-navigation.md) · [Next lesson](lesson-08-data-fetching.md)
