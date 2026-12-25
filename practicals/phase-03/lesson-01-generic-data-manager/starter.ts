type Product = { id: number; name: string; price: number };
type Customer = { id: number; name: string; email: string };
type ApiResponse<T> = { success: boolean; data: T; message: string };
const products: Product[] = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Smartphone", price: 800 }
];
const customers: Customer[] = [
    { id: 1, name: "John Doe", email: "john@example.com" },
    { id: 2, name: "Jane Smith", email: "jane@example.com" }
];
function getFirstItem<T>(items: T[]): T | undefined {
    // TODO: Return the first element safely.
    return undefined;
}
// TODO: Build typed responses and print names, empty case, messages and counts.
console.log(getFirstItem(products), getFirstItem(customers));
export {};
