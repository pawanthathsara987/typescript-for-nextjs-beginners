# Lesson 07 – useEffect & API Integration

## Learning outcomes
- Side effects පැහැදිලි කිරීම.
- Dependency array හැසිරීම තේරුම් ගැනීම.
- `fetch`, Promise, async/await භාවිත කිරීම.
- Loading සහ error states handle කිරීම.

## 1. useEffect
`useEffect` component එක React සමඟ synchronize කිරීමට භාවිත කරන Hook එකකි. උදාහරණ: API requests, subscriptions, browser APIs.

```tsx
useEffect(() => {
  document.title = "Product Manager";
}, []);
```

Dependency patterns:
- Dependency array නොමැතිව: සෑම commit/render එකකට පසුව.
- `[]`: mount පසු (development Strict Mode එකේ extra setup/cleanup cycle එකක් දැකිය හැකියි).
- `[count]`: `count` වෙනස් වූ විට, සහ initial mount පසු.

## 2. Fetch API
`fetch()` Promise එකක් return කරනවා. `response.json()` ද Promise එකක් return කරනවා.

```tsx
const response = await fetch("https://dummyjson.com/products");
if (!response.ok) throw new Error("Request failed");
const data = await response.json();
```
HTTP 404/500 responses සඳහා `response.ok` පරීක්ෂා කරන්න; ඒවා සාමාන්‍යයෙන් fetch Promise reject කරන්නේ නැහැ.

## 3. Loading, error, data
```tsx
const [loading, setLoading] = useState(true);
const [error, setError] = useState<string | null>(null);
const [products, setProducts] = useState<Product[]>([]);
```
Request එක අතරතුර loading, failure එකකදී error, success එකකදී data පෙන්වන්න.

## 4. Cleanup API request
```tsx
useEffect(() => {
  const controller = new AbortController();
  async function load() {
    try {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error("Request failed");
      const data = await response.json();
      setProducts(data.products);
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") {
        setError(error.message);
      }
    }
  }
  load();
  return () => controller.abort();
}, []);
```

## Next.js connection
Next.js Server Components තුළ data fetching සඳහා `async` components සහ server-side patterns බොහෝ විට භාවිත වෙනවා. `useEffect` client-side synchronization සඳහායි; server data fetching සඳහා හැමවිටම එකම හොඳම ක්‍රමය නොවේ.

## MCQs
1. `useEffect` ප්‍රධාන භාවිතය? (A) Side effects/synchronization (B) CSS (C) Type aliases — **A**
2. `fetch()` return කරන්නේ? (A) Promise (B) Number (C) Boolean — **A**
3. HTTP status 404 වුණාම `fetch` automatically reject වෙනවාද? (A) ඔව් (B) නැහැ, `response.ok` check කරන්න — **B**
