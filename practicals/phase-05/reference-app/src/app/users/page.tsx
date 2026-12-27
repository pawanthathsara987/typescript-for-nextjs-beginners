import Link from "next/link";
import { getUsers } from "@/lib/api";

export default async function UsersPage() {
  const users = await getUsers();
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-bold">User Management</h1>
      {users.length === 0 && <p>No users available.</p>}
      {users.map(user => (
        <article key={user.id} className="border rounded p-4">
          <h2>{user.firstName} {user.lastName}</h2>
          <p>{user.email}</p>
          <Link className="text-blue-600" href={`/users/${user.id}`}>View Details</Link>
        </article>
      ))}
    </main>
  );
}
