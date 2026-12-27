# Phase 05 – Lesson 04: Dynamic Routes and Route Parameters

[← Phase 05](README.md) · [Previous lesson](lesson-03-routing-and-pages.md) · [Next lesson](lesson-05-layouts.md)

## Learning outcomes

- Create dynamic segments using [id].
- Resolve asynchronous params.
- Search typed arrays and handle missing data.

## 1. Dynamic routing

Products 100ක් තිබුණොත් වෙන වෙනම page.tsx files 100ක් හදන්න අවශ්‍ය නැහැ. [id] කියන dynamic folder එකෙන් URL එකේ ID එක capture කර content එක වෙනස් කරන්න පුළුවන්.

```text
src/app/products/[id]/page.tsx
```

/products/1, /products/2 සහ /products/3 එකම component එක invoke කරනවා. id value එක වෙනස් වෙනවා.

## 2. Params, Promise and destructuring

```tsx
type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  return <h1>Product ID: {id}</h1>;
}
```

Next.js නව App Router versions වල params Promise එකක්. async function තුළ await මගින් value ලබාගන්නවා. Object destructuring මගින් id property එක extract කරනවා. URL parameter එක string එකක්, "2" සහ number 2 strict equality වල සමාන නැහැ.

## 3. Example: Product details

```tsx
const products = [
  { id: 1, name: "Laptop", price: 150000 },
  { id: 2, name: "Keyboard", price: 8500 },
  { id: 3, name: "Mouse", price: 3500 },
];

// Inside async page, after await params:
const product = products.find(item => item.id === Number(id));
if (!product) return <h1>Product Not Found!</h1>;
return <h2>{product.name}</h2>;
```

find() පළමු matching object එක return කරනවා. හමු නොවුණොත් undefined. if (!product) early return එකෙන් පසුව TypeScript type narrowing කරන නිසා product.name safe ලෙස access කරන්න පුළුවන්. Demo එක custom message පෙන්වයි; real 404 behavior සඳහා notFound() from next/navigation භාවිත කළ හැකියි.

## 4. Student practical — step by step

```tsx
type Student = { id: number; name: string; course: string };
const students: Student[] = [
  { id: 1, name: "Pawan", course: "ICT" },
  { id: 2, name: "Kamal", course: "Software Engineering" },
  { id: 3, name: "Nimal", course: "Computer Science" },
];
```

StudentPageProps define කරන්න → async page create කරන්න → await params → Number(id) → find() → no student නම් early return → student.id/name/course display කරන්න. Reference app එකේ data shared lib/students.ts file එකට වෙන් කරලා තියෙනවා; Lesson 06 list page එකටත් එකම data reuse කළ හැකියි.

## 5. Multiple dynamic segments

```text
src/app/blog/[category]/[slug]/page.tsx
```
```tsx
type Props = { params: Promise<{ category: string; slug: string }> };

export default async function BlogPage({ params }: Props) {
  const { category, slug } = await params;
  return <main><p>{category}</p><p>{slug}</p></main>;
}
```

/blog/technology/nextjs-introduction → category = technology; slug = nextjs-introduction.

Official reference: [Dynamic route segments](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes).

## Common mistakes & revision

- Direct params.id භාවිත නොකර නව App Router async params await කරන්න.
- URL string එක number id සමඟ compare කිරීමට Number(id) භාවිත කරන්න.
- find result එක undefined විය හැකියි.
- Custom Not Found heading එකක් පමණක් return කිරීම HTTP 404 handling එක නොවේ.
- folder name [id] හා params property id එක සමාන විය යුතුයි.

## Practical

[Practical guide, starter code and solution](../../practicals/phase-05/lesson-04-dynamic-student-details/README.md). මුලින් ඔබම උත්සාහ කරන්න. ඉන්පසු reference solution එක සමඟ compare කරන්න.

## Knowledge check – MCQs

1. Dynamic segment syntax? A. (id) B. [id] C. id.ts
2. URL parameter initially? A. number B. boolean C. string
3. What can find() return if missing? A. undefined B. 0 C. ""
4. How to resolve async params? A. useState B. await params C. params.map()

<details>
<summary>Answers</summary>

1. B — square brackets dynamic segment එකක් define කරයි.
2. C — URL values string වේ.
3. A — matching element නැති නිසා undefined.
4. B — Promise එක resolve කරයි.

</details>

[← Phase 05](README.md) · [Previous lesson](lesson-03-routing-and-pages.md) · [Next lesson](lesson-05-layouts.md)
