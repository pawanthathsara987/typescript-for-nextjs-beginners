import type { User } from "./api-types";

// TODO: fetch /users with revalidate: 60, check response.ok and parse data.
export async function getUsers(): Promise<User[]> {
  return [];
}
// TODO: fetch /users/:id; return null for 404, throw for other errors.
export async function getUser(id: string): Promise<User | null> {
  console.log("TODO: fetch user", id);
  return null;
}
