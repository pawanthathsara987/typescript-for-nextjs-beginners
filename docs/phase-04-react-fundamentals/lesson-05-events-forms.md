# Lesson 05 – Event Handling & Forms

## Learning outcomes
- React events handle කිරීම.
- Parameters සහිත event handlers ලිවීම.
- Controlled inputs නිර්මාණය කිරීම.
- Form submission handle කිරීම.

## 1. Events
React event props camelCase: `onClick`, `onChange`, `onSubmit`.

```tsx
function ButtonExample() {
  const handleClick = () => alert("Clicked!");
  return <button onClick={handleClick}>Click me</button>;
}
```
`onClick={handleClick}` ලෙස function reference එක දෙන්න. `onClick={handleClick()}` ලෙස render අවස්ථාවේ call නොකරන්න.

Parameters:
```tsx
<button onClick={() => deleteProduct(101)}>Delete</button>
```

## 2. Controlled input
Input value එක React state එකෙන් පාලනය වේ.

```tsx
const [name, setName] = useState("");
<input value={name} onChange={event => setName(event.target.value)} />
```

## 3. Form submission
```tsx
const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  console.log(name);
};
<form onSubmit={handleSubmit}>
  <input value={name} onChange={e => setName(e.target.value)} />
  <button type="submit">Register</button>
</form>
```
`preventDefault()` browser එකේ default form navigation/reload එක නවත්වනවා.

## MCQs
1. Button click event? (A) `onClick` (B) `onSubmit` (C) `onFocus` — **A**
2. Controlled input value පාලනය කරන්නේ? (A) React state (B) CSS (C) URL — **A**
3. `preventDefault()` කරන්නේ? (A) Default browser behavior නවත්වනවා (B) State delete කරනවා (C) Component create කරනවා — **A**
