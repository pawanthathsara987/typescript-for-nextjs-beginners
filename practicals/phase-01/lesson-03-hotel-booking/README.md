# Practical 03 – Hotel Booking

[Lesson notes](../../../docs/phase-01-fundamentals/lesson-03-environment-setup.md) · [Home](../../../README.md)

## Scenario

Deluxe Room booking එකකට ගාස්තුව calculate කරන්න.

## Requirements

- [ ] roomName: Deluxe Room
- [ ] pricePerNight: 8500; nights: 3
- [ ] breakfastIncluded: true (no extra charge)
- [ ] Calculate total price and print every value.

## Expected output

```text
Room: Deluxe Room
Price per night: 8500
Nights: 3
Breakfast included: true
Total price: 25500
```

## Hint

Total = pricePerNight × nights. Breakfast සඳහා extra charge එකක් දී නැහැ.

## How to practice

Edit [starter.ts](starter.ts), then run these commands from repository root:

```bash
npm run build
node dist/practicals/phase-01/lesson-03-hotel-booking/starter.js
```

After trying the task, compare [solution.ts](solution.ts). To run the sample solution:

```bash
npm run lesson:03
```
