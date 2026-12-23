interface Person { readonly id: number; name: string; email: string; phone?: string; }
interface Department { id: number; name: string; }
interface Employee extends Person { readonly employeeId: string; salary: number; department: Department; }
interface Manager extends Employee { teamSize: number; bonus: number; }
function displayEmployee(e: Employee): void {
    console.log(`Employee: ${e.name}`);
    console.log(`Phone: ${e.phone ?? "Not provided"}`);
    console.log(`Department: ${e.department.name}`);
}
function managerTotal(m: Manager): number { return m.salary + m.bonus; }
const employee: Employee = { id: 1, employeeId: "EMP-001", name: "Pawan", email: "pawan@example.com", salary: 85000, department: { id: 10, name: "IT" } };
const manager: Manager = { id: 2, employeeId: "EMP-002", name: "Kamal", email: "kamal@example.com", salary: 150000, department: { id: 20, name: "Engineering" }, teamSize: 8, bonus: 25000 };
displayEmployee(employee);
console.log(`Manager total salary: Rs. ${managerTotal(manager)}`);
export {};
