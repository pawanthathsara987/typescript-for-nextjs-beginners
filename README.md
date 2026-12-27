# TypeScript for Next.js Beginners 🚀

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white)
![Progress](https://img.shields.io/badge/Course-Completed-brightgreen)
![Lessons](https://img.shields.io/badge/Lessons-38-blue)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

A beginner-friendly, practical learning repository
designed to teach TypeScript, React, and Next.js
step by step.

Learn the essential TypeScript concepts required
to start developing modern Next.js applications.

---

## 🎯 About This Repository

This repository is designed for beginners who want
to learn TypeScript specifically for Next.js development.

The course includes:

- Sinhala explanations
- English technical terminology
- Step-by-step lessons
- Real-world coding examples
- Hands-on practical exercises
- Starter code and complete solutions
- Expected outputs
- Knowledge checks and MCQs

---

## 📊 Course Progress

| Category | Progress |
|---|---|
| Learning Phases | 5/5 |
| Lessons | 38/38 |
| Practical Guides | 38/38 |
| Course Coverage | 100% |
| Status | Completed |

---

## 🗺️ Learning Roadmap

| Phase | Topic | Lessons | Status |
|---|---|---:|---|
| 01 | TypeScript Fundamentals | 7 | Completed |
| 02 | Core TypeScript | 8 | Completed |
| 03 | Advanced TypeScript | 7 | Completed |
| 04 | React with TypeScript | 8 | Completed |
| 05 | Next.js Fundamentals | 8 | Completed |

[View the Complete Learning Roadmap](resources/learning-roadmap.md)

---

## 📚 Phase 01 – TypeScript Fundamentals

Learn the basic concepts of TypeScript.

### Topics

1. Introduction to TypeScript
2. JavaScript vs TypeScript
3. Environment Setup
4. Variables and Basic Data Types
5. Type Annotation and Type Inference
6. Arrays and Tuples
7. Objects and TypeScript Types

### Learning Materials

- [Lesson Notes](docs/phase-01-fundamentals/)
- [Practical Exercises](practicals/phase-01/)

---

## 📚 Phase 02 – Core TypeScript

Learn the essential TypeScript concepts required
for structured application development.

### Topics

1. Functions and Return Types
2. Optional and Default Parameters
3. Type Aliases
4. Interfaces
5. Union and Intersection Types
6. Literal Types
7. Optional and Readonly Properties
8. Type Narrowing

### Learning Materials

- [Lesson Notes](docs/phase-02-core-typescript/)
- [Practical Exercises](practicals/phase-02/)

---

## 📚 Phase 03 – Advanced TypeScript

Learn reusable and maintainable TypeScript
techniques for real-world applications.

### Topics

1. Introduction to Generics
2. Generic Constraints and Defaults
3. Utility Types
4. Type Assertions and Advanced Types
5. Enums
6. Advanced Object Types
7. Modules and Type Imports

### Learning Materials

- [Lesson Notes](docs/phase-03-real-projects/)
- [Practical Exercises](practicals/phase-03/)

---

## ⚛️ Phase 04 – React with TypeScript

Learn how to apply TypeScript concepts
in React applications.

### Topics

1. Introduction to React and Environment Setup
2. JSX, TSX and Functional Components
3. Props
4. State and useState
5. Events and Forms
6. List and Conditional Rendering
7. useEffect and API Integration
8. Lifecycle, Cleanup and Custom Hooks

### Learning Materials

- [Lesson Notes](docs/phase-04-react-fundamentals/)
- [Practical Exercises](practicals/phase-04/)

---

## ▲ Phase 05 – Next.js Fundamentals

Learn the essential concepts required to start
developing Next.js applications.

### Topics

1. Introduction to Next.js and Environment Setup
2. Next.js Project Structure
3. Routing and Pages
4. Dynamic Routes and Route Parameters
5. Layouts and Nested Layouts
6. Navigation with Link and useRouter
7. Server Components vs Client Components
8. Data Fetching in Next.js

### Learning Materials

- [Lesson Notes](docs/phase-05-nextjs/)
- [Practical Exercises](practicals/phase-05/)
- [Next.js Reference Application](practicals/phase-05/reference-app/)

---

## 🎓 Learning Outcomes

After completing this course, learners should be
able to:

- Understand TypeScript fundamentals.
- Write type-safe functions and objects.
- Use interfaces, generics and utility types.
- Build reusable React components.
- Manage React state and events.
- Integrate REST APIs.
- Create Next.js pages and layouts.
- Implement dynamic routing.
- Understand Server and Client Components.
- Fetch data and handle loading and error states.
- Start developing beginner-level Next.js projects.

---

## 📂 Repository Structure

```text
typescript-for-nextjs-beginners/
├── docs/
│   ├── phase-01-fundamentals/
│   ├── phase-02-core-typescript/
│   ├── phase-03-real-projects/
│   ├── phase-04-react-fundamentals/
│   └── phase-05-nextjs/
├── practicals/
│   ├── phase-01/
│   ├── phase-02/
│   ├── phase-03/
│   ├── phase-04/
│   └── phase-05/
│       └── reference-app/
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.json
├── tsconfig.phase02.json
├── tsconfig.phase03.json
├── tsconfig.phase04.json
└── README.md
```

---

## 🛠️ Technologies

| Technology | Purpose |
|---|---|
| TypeScript | Type-safe application development |
| JavaScript | Programming fundamentals |
| React | Component-based UI development |
| Next.js | React application framework |
| Node.js | JavaScript runtime |
| npm | Dependency management |
| Tailwind CSS | UI styling |
| Git | Version control |
| GitHub | Source code hosting |
| Visual Studio Code | Development environment |

---

## 🚀 Getting Started

### Prerequisites

- Node.js (compatible LTS version)
- npm
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/pawanthathsara987/typescript-for-nextjs-beginners.git
```

### 2. Open the Project

```bash
cd typescript-for-nextjs-beginners
```

### 3. Install Dependencies

```bash
npm ci
```

### 4. Open in VS Code

```bash
code .
```

---

## 🧪 Course Verification

Install the root dependencies:

```bash
npm ci
```

Install the Next.js reference application dependencies:

```bash
npm ci --prefix practicals/phase-05/reference-app
```

### Individual Phase Verification

| Command | Description |
|---|---|
| `npm run check:phase01` | Phase 01 TypeScript checks |
| `npm run check:phase02` | Phase 02 solution type checks |
| `npm run check:phase03` | Phase 03 solution type checks |
| `npm run check:phase04` | Phase 04 React solution type checks |
| `npm run check:phase05` | Phase 05 Next.js verification suite |

### Verify All Phases

```bash
npm run check:all
```

This command executes the verification commands
for all five learning phases sequentially.

Verification stops if any phase fails.

### Build Phase 01

```bash
npm run build
```

The root build command compiles Phase 01
TypeScript files into the dist directory.

### Verification Scope

- Phase 01 uses the original TypeScript configuration.
- Phase 02 and Phase 03 check official solution code.
- Phase 04 checks React solution code using TypeScript.
- Phase 05 runs its existing verification suite.

Incomplete starter exercises and personal practice
files are not required to pass the solution checks.

Type checking does not replace runtime testing,
browser testing or independent practical exercises.
---

## ▲ Run the Next.js Reference Application

Navigate to the reference application:

```bash
cd practicals/phase-05/reference-app
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open:

http://localhost:3000

### Production Build

```bash
npm run build
```

### Verification

```bash
npm run verify
```

---

## 📖 Recommended Learning Approach

1. Read the lesson notes.
2. Understand the provided examples.
3. Open the corresponding practical guide.
4. Attempt the exercise using the starter code.
5. Compare your implementation with the solution.
6. Verify the expected output.
7. Complete the knowledge check, where available.
8. Continue to the next lesson.

---

## 💻 Practical Examples

The course includes examples based on:

- Student Management
- Hotel Booking
- Food Ordering
- Product Management
- Course Management
- Employee Management
- Interactive React Components
- Admin Dashboards
- Dynamic Next.js Pages
- API-based User Management

---

## 🌐 Official Learning Resources

- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev/learn)
- [Next.js Documentation](https://nextjs.org/docs)
- [Node.js Documentation](https://nodejs.org/docs/latest/api/)
- [MDN Web Docs](https://developer.mozilla.org/)

---

## 🔮 What to Learn Next

After completing this course, learners can explore:

- Next.js Route Handlers
- Server Actions
- Database Integration
- PostgreSQL and Prisma
- CRUD Operations
- Authentication and Authorization
- Full-Stack Application Development
- Testing and Deployment
- DevOps and CI/CD

These topics are outside the scope of the current
beginner learning roadmap.

---

## 🤝 Contributions

Suggestions, corrections and improvements
are welcome.

Feel free to open a GitHub Issue or submit
a Pull Request.

---

## 👨‍💻 Author

**Pawan Thathsara**

- [GitHub Profile](https://github.com/pawanthathsara987)

---

## 📜 License

This project is licensed under the MIT License.

See the [LICENSE](LICENSE) file for details.

Copyright (c) 2026 Pawan Thathsara.

---

## ⭐ Support

If this repository helps you learn TypeScript,
React or Next.js, consider giving it a star.

Happy Coding! 🚀