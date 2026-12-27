# Phase 05 – Lesson 01: Introduction & Environment Setup

[← Phase 05](README.md) · [Next lesson](lesson-02-project-structure.md)

## Learning outcomes

- Explain Next.js and its relationship to React.
- Create a TypeScript App Router project.
- Run the development server and a production build.

## 1. Next.js කියන්නේ මොකක්ද?

React කියන්නේ Components භාවිත කර UI නිර්මාණය කරන JavaScript library එකක්. Next.js යනු React මත ගොඩනැගුණු framework එකක්. UI එකට අමතරව routes, server rendering, data fetching සහ backend endpoints වැනි features එකම application එකක් තුළ ලබාගත හැකියි.

| React with Vite | Next.js |
| --- | --- |
| UI library + development tooling | React framework |
| Routing වෙනම සකස් කළ හැකියි | App Router file-based routing |
| Server integration වෙනම සකස් කළ හැකියි | Server Components, Route Handlers |
| Browser-side React fundamentals | Full application structure |

උදාහරණ: Portfolio site එකක් Home, About, Projects සහ Contact pages වලට බෙදමු. Next.js folder names අනුව URLs හඳුනාගන්නවා. React දැනුම අපි නැවත භාවිත කරනවා.

## 2. Environment check (macOS)

Terminal එක open කරන්න. Node.js 22 හෝ 24 වැනි supported LTS version එකක් යොදාගන්න. Reference app එක Node 24 සමඟ test කරනවා.

```bash
node -v
npm -v
```

## 3. Create your personal project

Existing learning repository එකේ project එක දැනටමත් හදා තිබේ නම් නැවත create කරන්න එපා. Personal practice සඳහා repository root එකෙන් පිටත හෝ ignored practice/ folder එකක් තුළ create කරන්න.

```bash
npx create-next-app@latest nextjs-learning
cd nextjs-learning
npm run dev
```

CLI එකේ customize settings තෝරා TypeScript, ESLint, Tailwind CSS, src/ directory සහ App Router enable කරන්න. React Compiler අවශ්‍ය නැහැ. Import alias @/* තබන්න. Prompt එකේ Cache Components option තිබේ නම් මෙහි සාම්ප්‍රදායික fetch cache examples සඳහා No තෝරන්න. CLI prompts version එක අනුව වෙනස් විය හැකියි.

Browser එකෙන් http://localhost:3000 open කරන්න (terminal එක වෙනත් port එකක් පෙන්වුවහොත් ඒක භාවිත කරන්න). Starter UI එක දිස් විය යුතුයි.

## 4. Dev vs production

```bash
# Dev server: Ctrl+C නවත්වා
npm run build
npm run start
```

Development server එක file changes ඉක්මනින් reload කරනවා. Production build එක deploy සඳහා optimized output සකසනවා. npm run start සාර්ථක build එකකට පසුව භාවිත කරන්න. Next.js output එක .next/ තුළ තබනවා.

Official reference: [Installation](https://nextjs.org/docs/app/getting-started/installation).

## Common mistakes & revision

- npm commands package.json තිබෙන project directory එකේ run කරන්න.
- .next/ සහ node_modules/ GitHub එකට commit නොකරන්න.
- Vite project එකක් නැවත create කිරීම නොව Next.js App Router project එකක් create කරන්න.
- මතක තබාගන්න: React = UI; Next.js = React framework + application features.

## Practical

[Practical guide, starter code and solution](../../practicals/phase-05/lesson-01-environment-setup/README.md). මුලින් ඔබම උත්සාහ කරන්න. ඉන්පසු reference solution එක සමඟ compare කරන්න.

## Knowledge check – MCQs

1. Next.js is a: A. Database B. React framework C. CSS-only tool
2. Which starts development? A. npm run dev B. npm run build C. npm run start
3. Which folder stores Next.js build artifacts? A. public B. docs C. .next

<details>
<summary>Answers</summary>

1. B — React මත application features එකතු කරයි.
2. A — developer changes test කරන server එක start වේ.
3. C — generated artifacts තබන directory එක.

</details>

[← Phase 05](README.md) · [Next lesson](lesson-02-project-structure.md)
