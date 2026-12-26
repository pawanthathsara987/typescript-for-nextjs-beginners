# Lesson 04 – State Management with useState

## Learning outcomes
- State සහ re-rendering තේරුම් ගැනීම.
- `useState` භාවිතයෙන් state නිර්මාණය/යාවත්කාලීන කිරීම.
- Primitive සහ array state භාවිත කිරීම.
- Immutable updates, spread operator තේරුම් ගැනීම.

## 1. State
State යනු component එකට අදාළ වෙනස් විය හැකි data එකකි. State setter එකෙන් value update කළ විට React component එක නැවත render කර UI එක යාවත්කාලීන කරයි.

```tsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState<number>(0);
  return (
    <button onClick={() => setCount(previous => previous + 1)}>
      Count: {count}
    </button>
  );
}
```

- `count`: current value.
- `setCount`: update function.
- `0`: initial value.

State variable එක direct mutate නොකරන්න (`count++` වැරදියි). Setter භාවිත කරන්න.

## 2. State types
```tsx
const [name, setName] = useState<string>("");
const [age, setAge] = useState<number>(0);
const [loggedIn, setLoggedIn] = useState<boolean>(false);
const [tags, setTags] = useState<string[]>([]);
```
TypeScript බොහෝ විට initial value එකෙන් type infer කරන නිසා generic annotation එක සෑම විටම අවශ්‍ය නැහැ.

## 3. Array state සහ immutable update
```tsx
setProducts(previous => [
  ...previous,
  newProduct
]);
```
Spread operator (`...`) පැරණි items copy කරලා අලුත් array එකක් සෑදීමට උදව් කරනවා. React state arrays/objects mutate නොකර අලුත් value එකක් set කරන්න.

## 4. Shopping cart total
`total = products.reduce((sum, p) => sum + p.price * p.quantity, 0)`.

## Next.js connection
Interactive Client Components වල `useState` භාවිත වෙනවා. Next.js App Router තුළ browser interaction අවශ්‍ය component එක Client Component විය යුතුයි.

## MCQs
1. State update කරන්නේ? (A) Direct assignment (B) Setter function (C) CSS — **B**
2. State වෙනස් වූ විට React සාමාන්‍යයෙන්? (A) Re-render (B) Shut down (C) Delete data — **A**
3. Immutable array update සඳහා? (A) Spread operator (B) `push` on state directly (C) `sort` directly — **A**
