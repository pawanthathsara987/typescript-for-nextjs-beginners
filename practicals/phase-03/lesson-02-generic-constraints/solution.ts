type Product = { id: number; name: string; price: number; category: string };
type Customer = { id: number; name: string; email: string };
type ApiResponse<T = string> = { success: boolean; data: T; message: string };
function displayDetails<T extends { id: number; name: string }>(item: T): void {
    console.log("ID: " + item.id + ", Name: " + item.name);
}
function getProperty<T, K extends keyof T>(object: T, key: K): T[K] {
    return object[key];
}
const product: Product = { id: 1, name: "Laptop", price: 150000, category: "Electronics" };
const customer: Customer = { id: 2, name: "Pawan", email: "pawan@example.com" };
const textResponse: ApiResponse = { success: true, data: "Data loaded", message: "OK" };
const countResponse: ApiResponse<number> = { success: true, data: 200, message: "OK" };
const productResponse: ApiResponse<Product> = { success: true, data: product, message: "OK" };
displayDetails(product);
displayDetails(customer);
console.log(getProperty(product, "name"));
console.log(getProperty(product, "price"));
console.log(getProperty(customer, "email"));
console.log("Default response:", textResponse.data);
console.log("Number response:", countResponse.data);
console.log("Product response:", productResponse.data.name);
// getProperty(product, "email"); // Intentional compile error.
export {};
