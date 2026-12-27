export type ApiProduct = { id: number; title: string; price: number; description: string };
export type ProductResponse = { products: ApiProduct[] };
export type User = { id: number; firstName: string; lastName: string; email: string; age: number; phone: string };
export type UserResponse = { users: User[] };

// Runtime shape checks: TypeScript annotations alone do not validate JSON.
function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
export function isProduct(value: unknown): value is ApiProduct {
  return isObject(value) && typeof value.id === "number" &&
    typeof value.title === "string" && typeof value.price === "number" &&
    typeof value.description === "string";
}
export function isProductResponse(value: unknown): value is ProductResponse {
  return isObject(value) && Array.isArray(value.products) && value.products.every(isProduct);
}
export function isUser(value: unknown): value is User {
  return isObject(value) && typeof value.id === "number" &&
    typeof value.firstName === "string" && typeof value.lastName === "string" &&
    typeof value.email === "string" && typeof value.age === "number" && typeof value.phone === "string";
}
export function isUserResponse(value: unknown): value is UserResponse {
  return isObject(value) && Array.isArray(value.users) && value.users.every(isUser);
}
