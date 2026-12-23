# Lesson 04 – Interfaces

### 1. Define an interface
```ts
interface Person {
    id: number;
    name: string;
    email: string;
}
```
Objects assigned to `Person` must match its required properties.

### 2. Optional properties
```ts
interface Person {
    id: number;
    name: string;
    phone?: string;
}
```

### 3. Extending interfaces
```ts
interface Employee extends Person {
    employeeId: string;
    salary: number;
}
```
`Employee` includes Person's properties and its own properties.

### 4. Nested interfaces
```ts
interface Department {
    id: number;
    name: string;
}
interface Employee extends Person {
    department: Department;
}
```

### Next.js connection
Interfaces are often used for component props:
```tsx
interface EmployeeCardProps { employee: Employee; }
export default function EmployeeCard({ employee }: EmployeeCardProps) {
    return <h2>{employee.name}</h2>;
}
```
Type aliases can also describe object shapes. Interfaces support `extends`; aliases support unions and intersections.
