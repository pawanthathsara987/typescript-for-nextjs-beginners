# Practical 07 – Hotel Management

[Lesson notes](../../../docs/phase-01-fundamentals/lesson-07-objects-types.md) · [Home](../../../README.md)

## Scenario

Room සහ guest details typed objects වලින් model කරන්න.

## Requirements

- [ ] Room type: roomId number, roomName string, pricePerNight number, isAvailable boolean, description optional string.
- [ ] Guest interface: guestId number, guestName string, email string, phone optional string; nested address city/country.
- [ ] Create room 101 Deluxe Room price 8500 available true; guest 501 Guest A with email guest@example.com and address Matara, Sri Lanka.
- [ ] Print room name/price/status and guest ID/name/email/city/country; print phone only if provided.

## Expected output

```text
Room: Deluxe Room
Price per night: 8500
Available: true
Guest ID: 501
Guest: Guest A
Email: guest@example.com
City: Matara
Country: Sri Lanka
```

## Hint

Nested property: guest.address.city. Optional phone එක check කරන්න.

## How to practice

Edit [starter.ts](starter.ts), then run these commands from repository root:

```bash
npm run build
node dist/practicals/phase-01/lesson-07-hotel-management/starter.js
```

After trying the task, compare [solution.ts](solution.ts). To run the sample solution:

```bash
npm run lesson:07
```
