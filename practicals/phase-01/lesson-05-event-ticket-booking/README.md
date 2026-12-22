# Practical 05 – Event Ticket Booking

[Lesson notes](../../../docs/phase-01-fundamentals/lesson-05-type-annotation-inference.md) · [Home](../../../README.md)

## Scenario

Conference ticket booking total calculate කරන්න.

## Requirements

- [ ] Inference: eventName Tech Conference 2027, ticketPrice 2500, quantity 4, discountPercentage 10, isBookingOpen true
- [ ] Annotation: customerName = Learner A; bookingReference: string | null = null
- [ ] Function calculateBookingTotal(price, quantity, discount) with numeric parameters and inferred return type.
- [ ] Calculate subtotal, discount amount and total. Set reference to BK001; print details.

## Expected output

```text
Event: Tech Conference 2027
Customer: Learner A
Ticket price: 2500
Quantity: 4
Discount: 10
Booking open: true
Reference: BK001
Final price: 9000
```

## Hint

Parameter types explicit; return type compiler එකට infer කරන්න දෙන්න.

## How to practice

Edit [starter.ts](starter.ts), then run these commands from repository root:

```bash
npm run build
node dist/practicals/phase-01/lesson-05-event-ticket-booking/starter.js
```

After trying the task, compare [solution.ts](solution.ts). To run the sample solution:

```bash
npm run lesson:05
```
