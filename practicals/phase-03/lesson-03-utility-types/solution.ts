type Product = { id: number; name: string; price: number; description: string; category: string };
type User = { id: number; name: string; email?: string; phone?: string };
type UpdateProduct = Partial<Product>;
type CompleteUser = Required<User>;
type ProductSummary = Pick<Product, "id" | "name" | "price">;
type CreateProduct = Omit<Product, "id">;
type ReadonlyProduct = Readonly<Product>;
type Category = "Electronics" | "Clothing" | "Food";
type ProductCount = Record<Category, number>;

const product: Product = { id: 1, name: "Laptop", price: 150000, description: "Portable computer", category: "Electronics" };
const update: UpdateProduct = { price: 125000 };
const user: CompleteUser = { id: 1, name: "Pawan", email: "pawan@example.com", phone: "0770000000" };
const summary: ProductSummary = { id: product.id, name: product.name, price: product.price };
const create: CreateProduct = { name: "Keyboard", price: 8500, description: "USB keyboard", category: "Electronics" };
const readonlyProduct: ReadonlyProduct = product;
// readonlyProduct.price = 100; // Intentional compile error.
const counts: ProductCount = { Electronics: 25, Clothing: 40, Food: 15 };
console.log("Update price:", update.price);
console.log("Complete user:", user.name, user.email, user.phone);
console.log("Summary:", summary.id, summary.name, summary.price);
console.log("Create:", create.name, create.price);
console.log("Readonly:", readonlyProduct.name);
console.log("Electronics:", counts.Electronics);
console.log("Clothing:", counts.Clothing);
console.log("Food:", counts.Food);
export {};
