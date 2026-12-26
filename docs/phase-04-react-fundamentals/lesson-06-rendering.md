# Lesson 06 – List Rendering & Conditional Rendering

## Learning outcomes
- Array data UI එකේ render කිරීම.
- `map`, `filter`, `find` භාවිත කිරීම.
- Conditional rendering ක්‍රම භාවිත කිරීම.
- Stable keys තෝරාගැනීම.

## 1. List rendering with map
```tsx
const names = ["Laptop", "Keyboard", "Mouse"];
return <ul>{names.map(name => <li key={name}>{name}</li>)}</ul>;
```
`map()` array එකේ එක් එක් item එක transform කරලා අලුත් array එකක් return කරනවා. React list items සඳහා stable unique `key` එකක් දෙන්න. Array index එක key ලෙස භාවිත කිරීම reorder/insert/remove වන lists වලදී ගැටලු ඇති කළ හැකියි.

## 2. Conditional rendering
Ternary:
```tsx
{isLoggedIn ? <h2>Welcome</h2> : <h2>Please login</h2>}
```
Logical AND:
```tsx
{isAdmin && <button>Admin dashboard</button>}
```
`if`:
```tsx
if (loading) return <p>Loading...</p>;
if (error) return <p>{error}</p>;
```

## 3. Array methods
- `map()` – item එකකට output එකක් සෑදීම.
- `filter()` – condition එකට ගැළපෙන සියලු items.
- `find()` – පළමු matching item එක හෝ `undefined`.
- `reduce()` – array එකක් එක accumulated result එකකට අඩු කිරීම.

## Next.js connection
Database/API data lists, search results, blog cards සහ conditional loading/error states render කිරීමට මේවා භාවිත වෙනවා.

## MCQs
1. සියලු items transform කරන්නේ? (A) `find` (B) `map` (C) `reduce` — **B**
2. Matching items සියල්ල? (A) `filter` (B) `find` (C) `pop` — **A**
3. පළමු matching item? (A) `map` (B) `find` (C) `filter` — **B**
