# Practical 07 – Server Components vs Client Components

[← Phase 05 practicals](../README.md) · [Lesson notes](../../../docs/phase-05-nextjs/lesson-07-server-client-components.md)

## ඔබගේ කාර්යය

Tutorial examples: server-demo/page.tsx, client-demo/page.tsx, shop/page.tsx සහ QuantitySelector.tsx.

Hotel practical:
1. src/app/hotel/page.tsx – Server Component. Room type: id, name, pricePerNight, capacity, description.
2. Sample room: id 1, Deluxe Room, 12000 LKR, 2 guests, Comfortable room with sea view.
3. src/components/BookingCalculator.tsx – Client Component. pricePerNight prop type number.
4. useState(1) මගින් nights, increase/decrease buttons. Minimum nights 1; disable decrease at 1.
5. total = pricePerNight * nights; total render කරන්න.
6. Hotel page එක calculator import කර room.pricePerNight pass කරන්න.
7. /hotel, /shop සහ /client-demo test කරන්න.

## Starter files

- `src/app/hotel/page.tsx`
- `src/components/BookingCalculator.tsx`

`starter/` යටතේ තිබෙන files වල TODO කොටස් ඔබම සම්පූර්ණ කරන්න. ඒවා අපේක්ෂිත output එක ලබාදීමට තවම සම්පූර්ණ නැහැ. ඔබගේ personal Next.js project එකේ අදාළ `src/` paths වලට copy කරන්න; කලින් ලියූ code review කර backup එකක් තබාගන්න.

## Reference solution files

- `src/app/client-demo/page.tsx`
- `src/app/hotel/page.tsx`
- `src/app/server-demo/page.tsx`
- `src/app/shop/page.tsx`
- `src/components/BookingCalculator.tsx`
- `src/components/QuantitySelector.tsx`

`solution/` එකේ files path අනුව review කරන්න. මෙය පෙර lessons වල files මත ගොඩනඟන incremental example එකක්; මුළු project එකක් ලෙස solution folder එක run කරන්න බැහැ. Solution files සෘජුවම full [reference-app](../reference-app/README.md) එකටද එකතු කර තිබෙනවා. පරණ snapshot එකක code එක final app එකට overwrite නොකරන්න.

## Compile and run

Personal project එකේ root folder එක (package.json තිබෙන තැන) හෝ `reference-app` folder එක Terminal එකෙන් open කරන්න.

```bash
npm install
npm run dev
# Development server එක නවත්වා:
npm run build
```

Browser එකේ Vite නොව Next.js terminal එක පෙන්වන address එක භාවිත කරන්න; සාමාන්‍යයෙන් http://localhost:3000. [Expected behavior](expected-output.txt) සමඟ compare කරන්න.

Full reference app එකේ API routes වලට internet හෝ local fixture server අවශ්‍යයි. සම්පූර්ණ setup සඳහා [reference-app README](../reference-app/README.md) බලන්න.
