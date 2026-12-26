# Lesson 08 – Lifecycle, Cleanup & Custom Hooks

## Learning outcomes
- Mounting, updating, unmounting තේරුම් ගැනීම.
- Effect cleanup function භාවිත කිරීම.
- Timers සහ fetch requests cleanup කිරීම.
- Reusable Custom Hook එකක් නිර්මාණය කිරීම.

## 1. Lifecycle
- Mounting: component එක UI එකට පළමු වරට ඇතුළත් වීම.
- Updating: props/state වෙනස් වීමෙන් render/update වීම.
- Unmounting: component එක UI එකෙන් ඉවත් වීම.

## 2. Cleanup function
Effect එකේ return කරන function එක cleanup එකයි. Dependencies වෙනස් වී effect එක නැවත setup කිරීමට පෙර සහ component unmount වන විට cleanup ක්‍රියාත්මක වේ.

```tsx
useEffect(() => {
  const timer = window.setInterval(() => {
    setSeconds(value => value + 1);
  }, 1000);

  return () => window.clearInterval(timer);
}, []);
```

## 3. AbortController
API request එකක් component එක ඉවත් වූ විට cancel කිරීමට `AbortController` සහ `signal` භාවිත කළ හැකියි. Abort error එක සාමාන්‍ය error එකක් ලෙස පෙන්වන්න එපා.

## 4. Custom Hooks
නැවත භාවිත කළ හැකි stateful logic එක function එකකට ගෙන යාම Custom Hook එකකි. නම `use` වලින් පටන් ගන්න.

```tsx
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  const increase = () => setCount(value => value + 1);
  const decrease = () => setCount(value => value - 1);
  const reset = () => setCount(initialValue);
  return { count, increase, decrease, reset };
}
```
Custom Hook එකක් React component එකක හෝ වෙනත් Custom Hook එකක top level එකේ පමණක් call කරන්න.

## MCQs
1. Lifecycle stages? (A) Mount/update/unmount (B) Open/close (C) Start/stop only — **A**
2. Timer cleanup? (A) `clearInterval` (B) `map` (C) `JSON.parse` — **A**
3. Custom Hook name? (A) `counter` (B) `useCounter` (C) `CounterHookClass` — **B**
