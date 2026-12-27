import Link from "next/link";
import { notFound } from "next/navigation";
import { getUser } from "@/lib/api";

type UserPageProps = { params: Promise<{ id: string }> };

export default async function UserPage({ params }: UserPageProps) {
  const { id } = await params;
  const user = await getUser(id);
  if (!user) notFound();

  return (
    <main className="space-y-3">
      <Link className="text-blue-600" href="/users">Back to Users</Link>
      <h1 className="text-2xl font-bold">User Details</h1>
      <h2>{user.firstName} {user.lastName}</h2>
      <p>User ID: {user.id}</p>
      <p>Email: {user.email}</p>
      <p>Age: {user.age}</p>
      <p>Phone: {user.phone}</p>
    </main>
  );
}
