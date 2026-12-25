type Product = { id: number; name: string; price: number; category: string };
const apiData: unknown = { id: 1, name: "Laptop", price: 150000, category: "Electronics" };
type PaymentStatus = "pending" | "success" | "failed";
// TODO: Demonstrate assertion and implement isProduct.
// TODO: Convert price, narrow data, implement throwError and exhaustive payment status.
console.log(apiData);
export {};
