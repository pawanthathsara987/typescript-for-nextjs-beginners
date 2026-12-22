# Practical 06 – Shopping Cart

[Lesson notes](../../../docs/phase-01-fundamentals/lesson-06-arrays-tuples.md) · [Home](../../../README.md)

## Scenario

Laptop, Mouse, Keyboard ඇති cart එකක arrays handle කරන්න.

## Requirements

- [ ] Names: Laptop, Mouse, Keyboard; prices: 150000, 3500, 8500.
- [ ] push Monitor (20000) to both arrays; print, then pop both arrays.
- [ ] map() මගින් 10% discount; filter() මගින් original prices > 5000.
- [ ] Create student tuple [101, Learner A]; print results.

## Expected output

```text
Products: Laptop, Mouse, Keyboard
After push: Laptop, Mouse, Keyboard, Monitor
After pop: Laptop, Mouse, Keyboard
Discounted prices: 135000, 3150, 7650
Prices above 5000: 150000, 8500
Student ID: 101
Student Name: Learner A
```

## Hint

Multiple students නම් [number, string][] භාවිත කරන්න.

## How to practice

Edit [starter.ts](starter.ts), then run these commands from repository root:

```bash
npm run build
node dist/practicals/phase-01/lesson-06-shopping-cart/starter.js
```

After trying the task, compare [solution.ts](solution.ts). To run the sample solution:

```bash
npm run lesson:06
```
