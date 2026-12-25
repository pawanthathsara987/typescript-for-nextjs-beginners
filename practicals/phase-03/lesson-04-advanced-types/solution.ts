type Product = { id: number; name: string; price: number; category: string };
const apiData: unknown = { id: 1, name: "Laptop", price: 150000, category: "Electronics" };
const product = apiData as Product; // Known demonstration data only.
function isProduct(data: unknown): data is Product {
    if (typeof data !== "object" || data === null) return false;
    return "id" in data && typeof data.id === "number"
        && "name" in data && typeof data.name === "string"
        && "price" in data && typeof data.price === "number"
        && "category" in data && typeof data.category === "string";
}
function processData(data: unknown): void {
    switch (typeof data) {
        case "string": console.log("String:", data.toUpperCase()); break;
        case "number": console.log("Number:", data * 2); break;
        case "boolean": console.log("Boolean:", data); break;
        default: console.log("Unsupported data");
    }
}
function throwError(message: string): never {
    throw new Error(message);
}
type PaymentStatus = "pending" | "success" | "failed";
function getPaymentMessage(status: PaymentStatus): string {
    switch (status) {
        case "pending": return "Payment is pending.";
        case "success": return "Payment was successful.";
        case "failed": return "Payment failed.";
        default:
            const invalid: never = status;
            throw new Error("Invalid payment status: " + invalid);
    }
}
console.log("Asserted product:", product.name, product.price);
if (isProduct(apiData)) console.log("Validated product:", apiData.name);
console.log("Invalid product accepted:", isProduct({ name: "Mouse" }));
const price = Number("250000");
console.log("Converted price:", price, typeof price);
console.log("Invalid conversion:", Number.isNaN(Number("abc")));
processData("Laptop");
processData(500);
processData(true);
processData([1, 2]);
processData(null);
try {
    throwError("Product not found");
} catch (error) {
    console.log(error instanceof Error ? error.message : "Unknown error");
}
console.log(getPaymentMessage("pending"));
console.log(getPaymentMessage("success"));
console.log(getPaymentMessage("failed"));
export {};
