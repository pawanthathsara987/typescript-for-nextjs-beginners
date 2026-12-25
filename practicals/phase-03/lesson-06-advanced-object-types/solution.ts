type Product = { id: number; name: string; price: number; category: string; inStock: boolean };
type ProductKeys = keyof Product;
const productKey1: ProductKeys = "id";
const productKey2: ProductKeys = "name";
const appConfig = { appName: "Product Manager", version: "1.0.0", maxProducts: 100, darkMode: true };
type AppConfig = typeof appConfig;
type AppConfigKeys = keyof typeof appConfig;
const configKey1: AppConfigKeys = "appName";
const configKey2: AppConfigKeys = "version";
const configKey3: AppConfigKeys = "maxProducts";
const configKey4: AppConfigKeys = "darkMode";
const config: AppConfig = appConfig;

type ProductName = Product["name"];
type ProductPrice = Product["price"];
type ProductStock = Product["inStock"];
type ProductValues = Product[keyof Product];
const productName: ProductName = "Laptop";
const productPrice: ProductPrice = 150000;
const productStock: ProductStock = true;
const value1: ProductValues = "Keyboard";
const value2: ProductValues = 8500;
const value3: ProductValues = false;

type BooleanFields<T> = { [K in keyof T]: boolean };
const productFlags: BooleanFields<Product> = {
    id: true, name: true, price: false, category: true, inStock: false
};
type MyPartial<T> = { [K in keyof T]?: T[K] };
type MyRequired<T> = { [K in keyof T]-?: T[K] };
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };
type Customer = { id: number; name: string; email?: string; phone?: string };
const update: MyPartial<Customer> = { name: "Pawan" };
const complete: MyRequired<Customer> = { id: 1, name: "Pawan", email: "pawan@example.com", phone: "0770000000" };
const readonlyCustomer: MyReadonly<Customer> = complete;
// readonlyCustomer.name = "Kamal"; // Intentional error.
type FormErrors<T> = { [K in keyof T]?: string };
const errors: FormErrors<Product> = { name: "Product name is required", price: "Invalid product price" };

console.log("Product keys:", productKey1, productKey2);
console.log("Config keys:", configKey1, configKey2, configKey3, configKey4);
console.log("Config:", config.appName, config.version, config.maxProducts, config.darkMode);
console.log("Product values:", productName, productPrice, productStock);
console.log("Value union:", value1, value2, value3);
console.log("Flags:", JSON.stringify(productFlags));
console.log("Partial customer:", update.name);
console.log("Required customer:", complete.email, complete.phone);
console.log("Readonly customer:", readonlyCustomer.name);
console.log("Name error:", errors.name);
console.log("Price error:", errors.price);
export {};
