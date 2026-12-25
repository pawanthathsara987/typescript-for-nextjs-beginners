type Product = { id: number; name: string; price: number };
type Customer = { id: number; name: string; email: string };
type ApiResponse<T> = { success: boolean; data: T; message: string };

function getFirstItem<T>(items: T[]): T | undefined {
    return items[0];
}
const products: Product[] = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Smartphone", price: 800 }
];
const customers: Customer[] = [
    { id: 1, name: "John Doe", email: "john@example.com" },
    { id: 2, name: "Jane Smith", email: "jane@example.com" }
];
const productResponse: ApiResponse<Product[]> = {
    success: true, data: products, message: "Products loaded"
};
const customerResponse: ApiResponse<Customer[]> = {
    success: true, data: customers, message: "Customers loaded"
};
console.log("First product:", getFirstItem(productResponse.data)?.name ?? "No items");
console.log("First customer:", getFirstItem(customerResponse.data)?.name ?? "No items");
console.log("Empty list:", getFirstItem<Product>([])?.name ?? "No items");
console.log(productResponse.message + ":", productResponse.data.length);
console.log(customerResponse.message + ":", customerResponse.data.length);
export {};
