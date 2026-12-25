type Product = { id: number; name: string; price: number; category: string };
type Customer = { id: number; name: string; email: string };
const product: Product = { id: 1, name: "Laptop", price: 150000, category: "Electronics" };
const customer: Customer = { id: 2, name: "Pawan", email: "pawan@example.com" };
// TODO: Define displayDetails, getProperty and ApiResponse<T = string>.
// TODO: Call helpers and create all three responses.
console.log(product, customer);
export {};
