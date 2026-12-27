# Phase 05 – Lesson 02: Next.js Project Structure

[← Phase 05](README.md) · [Previous lesson](lesson-01-introduction-environment-setup.md) · [Next lesson](lesson-03-routing-and-pages.md)

## Learning outcomes

- Explain important folders and files.
- Customize a typed page component.
- Understand the role of the root layout and children.

## 1. App Router project structure

```text
nextjs-learning/
├── public/
├── src/
│   └── app/
│       ├── globals.css
│       ├── layout.tsx
│       └── page.tsx
├── next.config.ts
├── package.json
├── tsconfig.json
└── postcss.config.mjs
```

src/ තුළ source code තිබෙනවා. src/app/ තුළ routes සහ special files. public/ තුළ images/icons වැනි static assets. public/logo.png නම් browser URL එක /logo.png. node_modules/ සහ .next/ generated folders.

## 2. page.tsx

```tsx
export default function Home() {
  return (
    <main>
      <h1>My Next.js Learning Journey</h1>
      <p>I am learning Next.js with TypeScript and React.</p>
    </main>
  );
}
```

App Router එකේ src/app/page.tsx root route (/) එකේ UI එකයි. Component එක default export කරන්න.

## 3. layout.tsx සහ children

```tsx
import type { ReactNode } from "react";
import "./globals.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

children prop එකට page හෝ nested layout content එක ලැබෙනවා. Root layout එකේ html සහ body tags තිබිය යුතුයි. Navbar/Footer ගැන Lesson 05 දී බලමු. Metadata export එක title/description සඳහා භාවිත කළ හැකියි.

## 4. Other files

| File | කාර්යය |
| --- | --- |
| globals.css | Global styles |
| package.json | Dependencies සහ scripts |
| tsconfig.json | TypeScript compiler configuration |
| next.config.ts | Next.js options |
| postcss.config.mjs | Tailwind/PostCSS setup |

```bash
npm run dev
npm run build
npm run start
```

ඔයාගේ personal project එකේ root layout මුලින් තිබෙන imports සහ fonts හොඳින් බලලා වෙනස් කරන්න. මේ reference app එක internet font download එකක් අවශ්‍ය නොවන ලෙස system font භාවිත කරනවා.

Official reference: [Project structure](https://nextjs.org/docs/app/getting-started/project-structure).

## Common mistakes & revision

- Root layout එකෙන් children ඉවත් කළොත් page එක render නොවේ.
- public/ path එක browser URL එකට එකතු කරන්න එපා (public/logo.png → /logo.png).
- File names case-sensitive විය හැකියි.
- page.tsx = route UI; layout.tsx = shared wrapper.

## Practical

[Practical guide, starter code and solution](../../practicals/phase-05/lesson-02-project-structure/README.md). මුලින් ඔබම උත්සාහ කරන්න. ඉන්පසු reference solution එක සමඟ compare කරන්න.

## Knowledge check – MCQs

1. Which renders the route UI? A. page.tsx B. package.json C. globals.css
2. Static assets belong in: A. node_modules B. public C. .next
3. children represents: A. Database B. CSS C. Nested content
4. Root layout includes: A. html and body B. Only button C. package.json

<details>
<summary>Answers</summary>

1. A — route page component එක මෙහි ලියනවා.
2. B — static files URL මගින් serve කළ හැකියි.
3. C — nested page/layout UI එක.
4. A — application document wrapper එක.

</details>

[← Phase 05](README.md) · [Previous lesson](lesson-01-introduction-environment-setup.md) · [Next lesson](lesson-03-routing-and-pages.md)
