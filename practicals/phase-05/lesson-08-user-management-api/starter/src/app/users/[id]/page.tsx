import { getUser } from "@/lib/api";
import { notFound } from "next/navigation";

export default async function UserPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getUser(id);
  if (!user) notFound();
  // TODO: Display full name, email, age, phone, and back link.
  return <main>User ID: {user.id}</main>;
}
