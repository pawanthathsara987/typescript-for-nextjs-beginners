# Phase 05 – Lesson 06: Navigation – Link and useRouter

[← Phase 05](README.md) · [Previous lesson](lesson-05-layouts.md) · [Next lesson](lesson-07-server-client-components.md)

## Learning outcomes

- Navigate between internal routes with Link.
- Use useRouter for programmatic navigation.
- Highlight active routes with usePathname.
- Integrate navigation with typed student records.

## 1. Link vs anchor

HTML anchor එකෙන් සාමාන්‍ය page navigation සිදුවෙනවා. Next.js Link එක internal routes අතර client-side navigation සඳහා භාවිත කරනවා. Shared layouts retain කිරීමට සහ අවශ්‍ය විට route prefetch කිරීමට උදව් වෙනවා.

```tsx
import Link from "next/link";

<Link href="/about">About</Link>
```

External URLs සඳහා normal anchor එකක් භාවිත කළ හැකියි. Prefetch behavior එක route/configuration සහ dev/production අනුව වෙනස් වෙනවා.

## 2. Dynamic links and template literals

```tsx
{products.map(product => (
  <Link key={product.id} href={`/products/${product.id}`}>
    {product.name}
  </Link>
))}
```

Backtick template literal එක තුළ dollar-sign braces මගින් expression එක string එකට interpolate කරනවා. ID 2 නම් /products/2. Lesson 04 dynamic detail route එක අවශ්‍යයි.

## 3. Programmatic navigation

```tsx
"use client";
import { useRouter } from "next/navigation";

export default function Navigation() {
  const router = useRouter();
  return <button onClick={() => router.push("/dashboard")}>Go to Dashboard</button>;
}
```

useRouter() hook එක Client Component එකක use කරන්න. App Router import එක next/navigation (next/router නොවේ).

| Method | Behavior |
| --- | --- |
| push | New history entry |
| replace | Current history entry replace |
| back | Previous entry |
| forward | Next entry |
| refresh | Request fresh route render; every data cache entry automatically clear නොවේ |

Login success වුණාම router.replace("/dashboard") භාවිත කළ හැකියි. මේ package එකේ admin / 1234 example එක **navigation demonstration එකක් පමණයි**. Real authentication, authorization හෝ route protection එකක් නැහැ. Real passwords browser code එකේ තබන්න එපා.

## 4. Active links with usePathname()

```tsx
"use client";
import { usePathname } from "next/navigation";

const pathname = usePathname();
// Inside Navbar component:
const isActive = pathname === link.href ||
  (link.href !== "/" && pathname.startsWith(`${link.href}/`));
```

usePathname() current path එක ලබාදෙනවා. Exact match හෝ nested path එකට prefix match (slash boundary) කරනවා. Home "/" එක හැම route එකකටම match නොවන ලෙස exception එකක් දාන්න. Active link එක className අනුව highlight කරන්න.

## 5. Student navigation

Student details route එක කලින් තිබෙනවා. /students list එක හදලා View Details links, Back to Students link සහ router buttons එකතු කරමු. Data shared lib/students.ts එකෙන් import කරන නිසා duplication අඩු වෙනවා.

Official references: [Link](https://nextjs.org/docs/app/api-reference/components/link), [useRouter](https://nextjs.org/docs/app/api-reference/functions/use-router), [usePathname](https://nextjs.org/docs/app/api-reference/functions/use-pathname).

## Common mistakes & revision

- useRouter/usePathname hooks සඳහා client boundary අවශ්‍යයි.
- next/router Pages Router API එක App Router සඳහා import නොකරන්න.
- onClick={router.push("/dashboard")} ලෙස render කරන වෙලාවේ call නොකරන්න.
- Untrusted URLs router.push/replace වෙත සෘජුව pass නොකරන්න.
- Hard-coded demo login production authentication ලෙස භාවිත නොකරන්න.

## Practical

[Practical guide, starter code and solution](../../practicals/phase-05/lesson-06-student-navigation/README.md). මුලින් ඔබම උත්සාහ කරන්න. ඉන්පසු reference solution එක සමඟ compare කරන්න.

## Knowledge check – MCQs

1. Internal navigation component? A. Link B. Image C. useState
2. App Router useRouter import? A. next/router B. next/navigation C. react
3. Which replaces current history entry? A. push B. back C. replace
4. Current path hook? A. usePathname B. useEffect C. useState
5. Hook with button event requires? A. use server B. use client C. no component

<details>
<summary>Answers</summary>

1. A — internal client-side route navigation.
2. B — App Router API module එක.
3. C — browser history entry එක replace කරයි.
4. A — current pathname ලබාදෙයි.
5. B — Client Component boundary එක.

</details>

[← Phase 05](README.md) · [Previous lesson](lesson-05-layouts.md) · [Next lesson](lesson-07-server-client-components.md)
