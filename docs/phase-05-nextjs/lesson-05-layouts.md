# Phase 05 – Lesson 05: Layouts and Nested Layouts

[← Phase 05](README.md) · [Previous lesson](lesson-04-dynamic-routes.md) · [Next lesson](lesson-06-navigation.md)

## Learning outcomes

- Define root and nested layouts.
- Use ReactNode and children.
- Compose reusable navigation, footer and sidebar components.

## 1. Layout

Layout කියන්නේ routes කිහිපයකට පොදු UI structure එක. Navbar සහ Footer හැම page එකකම නැවත ලියනවා වෙනුවට root layout එක තුළ එක් වරක් ලියමු.

```tsx
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-1 p-6">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
```

@/ alias එක src/ වෙත point කරනවා. ReactNode type එක React render කළ හැකි content represent කරනවා. children එකට current page/nested layout එක ලැබෙනවා.

## 2. Reusable components

```tsx
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white p-4">
      <Link href="/">Home</Link>{" "}
      <Link href="/about">About</Link>
    </nav>
  );
}
```

Link internal navigation සඳහා. Lesson 06 දී විස්තරාත්මකව බලමු. Tailwind classes: flex = flexbox, flex-col = vertical, min-h-screen = viewport අවම height, flex-1 = remaining space, p-4 = padding.

## 3. Nested layout

```text
src/app/
├── layout.tsx
├── page.tsx
└── dashboard/
    ├── layout.tsx
    ├── page.tsx
    └── settings/
        └── page.tsx
```

Root layout එක සියලු routes වලට apply වෙනවා. dashboard/layout.tsx එක /dashboard සහ descendants සඳහා පමණක් apply වෙනවා.

```tsx
import type { ReactNode } from "react";
import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-[60vh]">
      <Sidebar />
      <div className="flex-1 p-6">{children}</div>
    </div>
  );
}
```

Nested layout එකේ html/body නැවත ලියන්න එපා. Shared layout UI එක route navigation එකේ පවත්වාගත හැකියි.

| Root layout | Nested layout |
| --- | --- |
| Entire app | Specific branch |
| Required root document tags | No additional document tags |
| Navbar/Footer | Dashboard sidebar |

Official reference: [layout file convention](https://nextjs.org/docs/app/api-reference/file-conventions/layout).

## Common mistakes & revision

- children prop එක render කිරීම අමතක නොකරන්න.
- Nested layout එකට html/body නොදමන්න.
- Admin sidebar එක root layout එකට දැම්මොත් අනෙක් routes වලටත් පෙන්වයි.
- Existing generated globals.css/config අහම්බෙන් delete නොකරන්න.

## Practical

[Practical guide, starter code and solution](../../practicals/phase-05/lesson-05-admin-layout/README.md). මුලින් ඔබම උත්සාහ කරන්න. ඉන්පසු reference solution එක සමඟ compare කරන්න.

## Knowledge check – MCQs

1. Purpose of layout.tsx? A. Shared UI B. Database tables C. Package install
2. Which layout needs html/body? A. Nested B. Root C. Every component
3. app/admin/layout.tsx applies to: A. / only B. every route C. /admin and descendants
4. Type of children? A. ReactNode B. number only C. URL

<details>
<summary>Answers</summary>

1. A — pages කිහිපයකට පොදු UI.
2. B — root document එක.
3. C — admin branch එකට පමණයි.
4. A — renderable content represent කරනවා.

</details>

[← Phase 05](README.md) · [Previous lesson](lesson-04-dynamic-routes.md) · [Next lesson](lesson-06-navigation.md)
