# Lesson 02 – JSX, TSX & Functional Components

## Learning outcomes
- JSX/TSX පැහැදිලි කිරීම.
- Functional Component එකක් ලිවීම.
- JSX rules භාවිත කිරීම.
- Components import/export කිරීම.

## 1. JSX සහ TSX
JSX යනු JavaScript තුළ HTML වැනි syntax එකකින් UI ලිවීමට ඉඩ දෙන syntax extension එකකි. TypeScript සමඟ JSX භාවිත කරන file extension එක `.tsx` වේ.

```tsx
function Welcome() {
  const name: string = "Pawan";
  return <h1>Hello, {name}</h1>;
}
export default Welcome;
```

`{}` ඇතුළේ JavaScript expressions ලියන්න පුළුවන්.

## 2. JSX rules
- Return කළ යුත්තේ එක root element එකක් හෝ Fragment එකක්.
- `class` වෙනුවට `className`.
- සියලු tags close කරන්න.
- JavaScript expression සඳහා `{}` භාවිත කරන්න.

```tsx
function Profile() {
  return (
    <>
      <h1>Student Profile</h1>
      <p className="description">ICT Undergraduate</p>
    </>
  );
}
```

## 3. Functional Components
Function එකක් JSX return කරන්නේ නම් එය React component එකක් ලෙස භාවිත කළ හැකියි. Component names Capital letter එකකින් ආරම්භ කරන්න.

## 4. Import and export
```tsx
// Welcome.tsx
export default function Welcome() {
  return <h1>Welcome</h1>;
}

// App.tsx
import Welcome from "./components/Welcome";
export default function App() {
  return <Welcome />;
}
```

## Next.js connection
Next.js App Router එකේ page සහ layout files ද React components මත පදනම් වේ.

## MCQs
1. TypeScript JSX file extension? (A) `.ts` (B) `.tsx` (C) `.js` — **B**
2. JSX හි CSS class attribute එක? (A) `class` (B) `className` (C) `cssClass` — **B**
3. JSX තුළ JavaScript expression ලියන්නේ? (A) `[]` (B) `{}` (C) `()` — **B**
