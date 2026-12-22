# Phase 01 – Lesson 03: Environment Setup

[← Contents](README.md) · [Previous lesson](lesson-02-javascript-vs-typescript.md) · [Next lesson](lesson-04-variables-data-types.md)

## Learning outcomes

- Node.js, npm සහ tsc හඳුනාගැනීම.
- macOS project environment setup කිරීම.
- TypeScript compile සහ run කිරීම.

## Required tools

Node.js – JavaScript runtime. npm – packages සහ scripts manage කරන tool එක. TypeScript compiler (tsc) – type check කර JS generate කරන tool එක. VS Code – source code editor එක.

## Step 1: Check Node.js

```bash
node -v
npm -v
```

නැත්නම් [Node.js website](https://nodejs.org/en/download) මගින් LTS version එක install කරන්න. Homebrew භාවිත කරනවා නම් compatible LTS version එකක් තෝරා install කරන්න.

## Step 2: Use this repository

ZIP එක extract කර project root folder එකේ Terminal open කරන්න.

```bash
npm install
npx tsc --version
npm run check
npm run build
npm run lesson:03
```

Standalone practice project එකක් පටන් ගැනීමට අවශ්‍ය නම් වෙනම folder එකක `npm init -y` සහ `npm install -D typescript @types/node` run කරන්න; `npx tsc --init` මගින් config එක සාදාගත හැකියි. මෙම repository එකේ ඒ files දැනටමත් තිබෙනවා.

## Step 3: VS Code

`code .` run කරන්න. Command එක නැත්නම් VS Code Command Palette (Cmd+Shift+P) හි **Shell Command: Install 'code' command in PATH** භාවිත කරන්න. නැත්නම් File → Open Folder.

## Project configuration

| File/setting | Purpose |
| --- | --- |
| package.json | Dependencies සහ npm scripts |
| package-lock.json | npm install පසු resolved dependency versions |
| tsconfig.json | Compiler settings |
| strict | Strict type checking |
| rootDir | Source directory |
| outDir | Generated JavaScript directory |
| noEmitOnError | Type errors තිබේ නම් emit නොකිරීම |

මෙහි source files practicals/ තුළ ඇත; dist/ තුළ ඒ folder structure එකම generate වේ.

## Common mistake: MODULE_NOT_FOUND

`pwd` සහ `ls` මගින් current directory එක verify කරන්න. Root එකේ සිට correct dist path එක run කරන්න; src/ හෝ practical folder එකේ සිට root-relative path එකක් දුන්නොත් වැරදි location එකක් search කරනවා.

## Next.js connection

Next.js projects වලත් package.json, tsconfig.json සහ npm scripts භාවිත වෙනවා. ඒවගේ actual script commands වෙනස් වේ.

## Quick revision

Install → type check → build → run.

## Practical

[Hotel Booking](../../practicals/phase-01/lesson-03-hotel-booking/README.md). මුලින් starter එක complete කරන්න.

## Knowledge check

1. Compiler settings ගබඩා කරන file එක?
2. Dependencies install කරන command එක?

<details>
<summary>Show answers</summary>

1. tsconfig.json.
2. npm install.

</details>

[← Contents](README.md) · [Previous lesson](lesson-02-javascript-vs-typescript.md) · [Next lesson](lesson-04-variables-data-types.md)
