# Phase 03 – Lesson 06: Advanced Object Types

[← Contents](README.md) · [Practical](../../practicals/phase-03/lesson-06-advanced-object-types/README.md)

## Learning outcomes

- Use keyof, typeof and indexed access types.
- Construct mapped types and modifiers.
- Model typed form errors.

## 1. keyof

```typescript
type Product = {
    id: number; name: string; price: number;
    category: string; inStock: boolean;
};
type ProductKeys = keyof Product;
const key: ProductKeys = "name";
// const wrong: ProductKeys = "email"; // Error
```

ProductKeys යනු "id" | "name" | "price" | "category" | "inStock" union එක. Object එකේ valid properties පමණක් පිළිගනී.

## 2. typeof type operator

```typescript
const appConfig = {
    appName: "Product Manager", version: "1.0.0",
    maxProducts: 100, darkMode: true
};
type AppConfig = typeof appConfig;
type AppConfigKeys = keyof typeof appConfig;
```

Runtime typeof operator එක value එකක category string/number වැනි නමක් ලබාදෙනවා. Type position එකේ typeof යෙදුවොත් පවතින variable එකෙන් TypeScript type එක ගන්නවා. Type එකෙන් keys ලබාගැනීමට keyof typeof භාවිත කරනවා.

## 3. Indexed Access Types

```typescript
type ProductName = Product["name"]; // string
type ProductPrice = Product["price"]; // number
type ProductStock = Product["inStock"]; // boolean
type PriceOrStock = Product["price" | "inStock"]; // number | boolean
type ProductValues = Product[keyof Product]; // string | number | boolean
```

Property එකේ type එක වෙනස් වුණොත් aliases ද ඒ අනුව වෙනස් වෙනවා. ProductValues නම declare කළා නම් ඒ නමම භාවිත කරන්න. PriceOrStock එකට "Keyboard" assign කළ නොහැකියි.

## 4. Mapped Types

```typescript
type BooleanFields<T> = {
    [K in keyof T]: boolean;
};
type ProductFlags = BooleanFields<Product>;
```

K in keyof T මගින් T එකේ හැම property එකක් සඳහාම අලුත් property එකක් සාදනවා. ProductFlags වල හැම value එකක්ම boolean.

```typescript
type MyPartial<T> = { [K in keyof T]?: T[K] };
type MyRequired<T> = { [K in keyof T]-?: T[K] };
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };
```

- ? → field එක optional කරනවා.
- -? → optional modifier ඉවත් කරනවා.
- readonly → assignment සීමා කරනවා.

මෙම custom types, built-in utility types හඳුනාගැනීමට උදව් වෙනවා.

## 5. Form errors

```typescript
type FormErrors<T> = {
    [K in keyof T]?: string;
};
const errors: FormErrors<Product> = {
    name: "Product name is required",
    price: "Invalid product price"
};
```

Error තිබෙන fields පමණක් object එකට එකතු කරනවා. Fields වැරදි නම් compiler එක පෙන්වනවා. FormErrors type එක actual inputs validate කරන්නේ නැහැ.

## Common mistakes & revision

- Type operator typeof සහ runtime typeof පටලවා නොගන්න.
- ProductValue / ProductValues නම එකම ආකාරයෙන් භාවිත කරන්න.
- Product["price" | "inStock"] වල string නැහැ.
- Mapped type එක runtime object එකක් හදා දෙන්නේ නැහැ.

මතක තබාගන්න: keyof = keys; typeof = value එකෙන් type; T[K] = field type; mapped type = fields transform.

## Next.js connection

Next.js product creation form එකක field-level validation feedback සඳහා FormErrors<Product> භාවිත කරන්න පුළුවන්. Error object එකෙන් errors.name, errors.price වැනි values UI එකේ පෙන්වන්න. Actual validation logic එක වෙනම ලියන්න.

## Practical

[Exercise, starter and reference solution](../../practicals/phase-03/lesson-06-advanced-object-types/README.md). මුලින් ඔබම practical එක කරන්න.

## MCQs

1. Which gives keys of a value's type? A. keyof typeof appConfig B. typeof keyof appConfig C. any
2. Product["price" | "inStock"] is? A. string B. number | boolean C. Product
3. Which removes optional modifiers? A. readonly B. ? C. -?

<details>
<summary>Answers</summary>

1. A — typeof value එකේ type එක ගෙන keyof keys ගන්නවා.
2. B — properties දෙකේ value types union වෙනවා.
3. C — -? optional modifier ඉවත් කරනවා.

</details>

[← Contents](README.md) · [Previous lesson](lesson-05-enums.md) · [Next lesson](lesson-07-modules-type-imports.md)
