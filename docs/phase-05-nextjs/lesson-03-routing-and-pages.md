# Phase 05 – Lesson 03: Routing and Pages – App Router

[← Phase 05](README.md) · [Previous lesson](lesson-02-project-structure.md) · [Next lesson](lesson-04-dynamic-routes.md)

## Learning outcomes

- Explain file-based routes.
- Create fixed and nested pages.
- Render a list using map and stable keys.

## 1. Routing

URL එක අනුව පෙන්වන page එක තීරණය කිරීම Routing කියලා හඳුන්වනවා. App Router එකේ folder එක path segment එකක් represent කරනවා. එහි page.tsx default export එකෙන් page content එක define කරනවා.

| File | URL |
| --- | --- |
| src/app/page.tsx | / |
| src/app/about/page.tsx | /about |
| src/app/projects/page.tsx | /projects |
| src/app/contact/page.tsx | /contact |
| src/app/dashboard/settings/page.tsx | /dashboard/settings |

Folder එකක් පමණක් තිබීම page එකක් නිර්මාණය කිරීමට ප්‍රමාණවත් නැහැ. Public page එක සඳහා page.tsx අවශ්‍යයි. route.ts වෙනම HTTP endpoint එකක් සඳහා භාවිත වෙනවා; මේ course එකේ backend Route Handlers ඉදිරියට.

## 2. Create an About page

File: src/app/about/page.tsx

```tsx
export default function AboutPage() {
  return (
    <main>
      <h1>About Me</h1>
      <p>I am an ICT undergraduate at the University of Ruhuna.</p>
    </main>
  );
}
```

Browser එකේ /about open කරන්න. Extra React Router install කරන්න අවශ්‍ය නැහැ.

## 3. Projects page and JavaScript array methods

```tsx
const projects = ["Portfolio Website", "Wild Rice Identification"];

export default function ProjectsPage() {
  return (
    <ul>
      {projects.map(project => <li key={project}>{project}</li>)}
    </ul>
  );
}
```

map() එක් item එකකට JSX element එකක් return කරනවා. Stable unique key එකක් React list items හඳුනා ගැනීමට භාවිත කරනවා. මේ list එකේ names unique නිසා name key ලෙස ගත්තා; dynamic records සඳහා id වඩා සුදුසුයි.

## 4. Nested routes

```text
src/app/dashboard/
├── page.tsx
├── profile/
│   └── page.tsx
└── settings/
    └── page.tsx
```

Dashboard overview එක /dashboard, profile එක /dashboard/profile, settings එක /dashboard/settings. Parent page එක තිබුණත් නැතත් child page එක තමන්ගේ route එකෙන් access කළ හැකියි. Shared UI සඳහා nested layout පසුව භාවිත කරමු.

Official reference: [Layouts and pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages).

## Common mistakes & revision

- src/app/about.tsx ලෙස file එකක් පමණක් තබා /about ලැබේ යැයි සිතීම වැරදියි.
- page.tsx default export එක අමතක කරන්න එපා.
- Folder name එක සහ route URL එක නිවැරදිව match කරන්න.
- මතක තබාගන්න: folder path + page.tsx = public page.

## Practical

[Practical guide, starter code and solution](../../practicals/phase-05/lesson-03-routing-pages/README.md). මුලින් ඔබම උත්සාහ කරන්න. ඉන්පසු reference solution එක සමඟ compare කරන්න.

## Knowledge check – MCQs

1. App Router page convention? A. about.tsx B. page.tsx C. index.html
2. URL of app/dashboard/profile/page.tsx? A. /profile B. /dashboard/profile C. /dashboard
3. Which renders array items? A. map B. find C. push
4. Does a folder alone expose a page? A. Yes B. No

<details>
<summary>Answers</summary>

1. B — page special file එකයි.
2. B — nested folder segments එකතු වෙනවා.
3. A — array එක JSX list එකක් බවට transform කරයි.
4. B — page file එකක් අවශ්‍යයි.

</details>

[← Phase 05](README.md) · [Previous lesson](lesson-02-project-structure.md) · [Next lesson](lesson-04-dynamic-routes.md)
