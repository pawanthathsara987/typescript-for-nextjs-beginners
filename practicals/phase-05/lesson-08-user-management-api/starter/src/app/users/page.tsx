import { getUsers } from "@/lib/api";
// TODO: Import Link and render the list.
export default async function UsersPage() {
  const users = await getUsers();
  return <main><h1>User Management</h1><p>Users: {users.length}</p></main>;
}
