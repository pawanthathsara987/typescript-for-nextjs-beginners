# Lesson 03 – Props & Component Reusability

## Learning outcomes
- Parent සිට Child වෙත data යැවීම.
- Props වල TypeScript types define කිරීම.
- Destructuring භාවිත කිරීම.
- Reusable component නිර්මාණය.

## 1. Props
Props (properties) යනු Parent Component එකකින් Child Component එකකට data ලබාදෙන ක්‍රමයයි. Props read-only ලෙස සලකන්න; Child එකෙන් ඒවා direct වෙනස් නොකරන්න.

```tsx
type StudentCardProps = {
  name: string;
  course: string;
  university: string;
};

function StudentCard({ name, course, university }: StudentCardProps) {
  return (
    <article>
      <h2>{name}</h2>
      <p>{course}</p>
      <p>{university}</p>
    </article>
  );
}
export default StudentCard;
```

Parent:
```tsx
<StudentCard name="Pawan" course="ICT" university="University of Ruhuna" />
<StudentCard name="Kamal" course="Software Engineering" university="University of Colombo" />
```

එකම component design එක data වෙනස් කරලා නැවත භාවිත කළ හැකියි.

## 2. Object destructuring
`function StudentCard(props: StudentCardProps)` ලෙස ලබාගත් object එකෙන් `props.name` කියා access කළ හැකියි. නැතිනම් parameters තුළම `{ name, course }` ලෙස destructure කළ හැකියි.

## Next.js connection
Next.js pages, layouts සහ reusable UI components අතර data pass කිරීමට Props නිතර භාවිත වෙනවා.

## MCQs
1. Props data යන්නේ? (A) Child සිට Parent (B) Parent සිට Child (C) Database සිට CSS — **B**
2. Props child එකෙන් direct mutate කළ යුතුද? (A) ඔව් (B) නැහැ — **B**
3. Props structure type කිරීම සඳහා? (A) `type`/`interface` (B) `alert` (C) `map` — **A**
