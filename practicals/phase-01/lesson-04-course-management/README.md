# Practical 04 – Course Management

[Lesson notes](../../../docs/phase-01-fundamentals/lesson-04-variables-data-types.md) · [Home](../../../README.md)

## Scenario

Online learning platform එකකට course details සහ discount calculate කරන්න.

## Requirements

- [ ] courseId 101; courseName Next.js Fundamentals; instructorName Kasun Perera
- [ ] coursePrice 12000; discountPercentage 25; totalLessons 24
- [ ] isEnrollmentOpen true; hasCertificate true; courseImage null
- [ ] Use const for fixed values; let for enrollment status.
- [ ] Calculate discount amount and final price; print all details; set enrollment to false.
- [ ] Print course/instructor message using a template literal.

## Expected output

```text
Course ID: 101
Course: Next.js Fundamentals
Instructor: Kasun Perera
Original price: 12000
Discount: 25
Discount amount: 3000
Final price: 9000
Lessons: 24
Enrollment open: true
Certificate: true
Image: null
Updated enrollment: false
Next.js Fundamentals is taught by Kasun Perera.
```

## Hint

Discount amount = price × percentage / 100.

## How to practice

Edit [starter.ts](starter.ts), then run these commands from repository root:

```bash
npm run build
node dist/practicals/phase-01/lesson-04-course-management/starter.js
```

After trying the task, compare [solution.ts](solution.ts). To run the sample solution:

```bash
npm run lesson:04
```
