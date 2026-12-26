# Lesson 01 – React Introduction & Environment Setup

## Learning outcomes
- React යනු කුමක්දැයි පැහැදිලි කිරීම.
- Component-based UI අදහස තේරුම් ගැනීම.
- Vite භාවිතයෙන් React + TypeScript project එකක් සකස් කිරීම.
- Development server සහ production build පරීක්ෂා කිරීම.

## 1. React කියන්නේ මොකක්ද?
React යනු user interfaces නිර්මාණය කිරීමට භාවිත කරන JavaScript library එකකි. UI එක කුඩා, නැවත භාවිත කළ හැකි Components වලට බෙදිය හැකියි.

උදාහරණයක්: Student Management System එකක `Navbar`, `StudentCard`, `StudentList` වැනි components තිබිය හැකියි.

## 2. Component-based architecture
Component එකක් යනු UI එකක නැවත භාවිත කළ හැකි කොටසකි. Components එකිනෙක compose කරලා විශාල application එකක් හදනවා.

## 3. React සහ Next.js
React UI library එකක්. Next.js යනු React මත ගොඩනැගුණු framework එකක්. Next.js routing, rendering සහ data-fetching patterns වැනි application-level features සපයයි. මේ phase එකේ React fundamentals ඉගෙනගැනීම Phase 05 සඳහා පදනමයි.

## 4. Environment setup
```bash
node --version
npm --version
npm create vite@latest phase-04-react -- --template react-ts
cd phase-04-react
npm install
npm run dev
```
Vite පෙන්වන local URL එක browser එකෙන් open කරන්න.

## 5. Project structure
- `src/` – application source code.
- `src/main.tsx` – React application එක DOM එකට mount කරන entry point.
- `src/App.tsx` – root component.
- `public/` – static assets.
- `package.json` – dependencies සහ scripts.

## 6. Build
```bash
npm run build
```
Build එක සාර්ථක නම් production-ready output එක `dist/` තුළ නිර්මාණය වේ.

## Key points
- React UI එක Components වලින් හදනවා.
- Vite development server එක local development සඳහා.
- `npm run build` production bundle එක සකස් කරනවා.

## MCQs
1. React ප්‍රධාන වශයෙන් භාවිත කරන්නේ කුමකටද? (A) Database (B) User interfaces (C) Operating systems — **Answer: B**
2. Vite project එකේ source code සාමාන්‍යයෙන් කොහෙද? (A) `src/` (B) `node_modules/` (C) `dist/` — **Answer: A**
3. Production build command එක කුමක්ද? (A) `npm run dev` (B) `npm run build` (C) `npm install` — **Answer: B**
