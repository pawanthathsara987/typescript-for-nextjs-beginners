import { isProductResponse, isUser, isUserResponse } from "./api-types";
import type { ApiProduct, User } from "./api-types";

// Public test API only. Keep private credentials in server-side modules.
const baseUrl = process.env.DUMMYJSON_BASE_URL ?? "https://dummyjson.com";

export async function getProducts(): Promise<ApiProduct[]> {
  const response = await fetch(`${baseUrl}/products`, { cache: "no-store" });
  if (!response.ok) throw new Error("Failed to fetch products");
  const data: unknown = await response.json();
  if (!isProductResponse(data)) throw new Error("Invalid products response");
  return data.products;
}

export async function getUsers(): Promise<User[]> {
  const response = await fetch(`${baseUrl}/users`, { next: { revalidate: 60 } });
  if (!response.ok) throw new Error("Failed to fetch users");
  const data: unknown = await response.json();
  if (!isUserResponse(data)) throw new Error("Invalid users response");
  return data.users;
}

export async function getUser(id: string): Promise<User | null> {
  if (!/^\d+$/.test(id) || Number(id) <= 0) return null;
  const response = await fetch(`${baseUrl}/users/${encodeURIComponent(id)}`, {
    next: { revalidate: 60 },
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Failed to fetch user");
  const data: unknown = await response.json();
  if (!isUser(data)) throw new Error("Invalid user response");
  return data;
}
