import { students } from "@/lib/students";

type StudentPageProps = { params: Promise<{ id: string }> };

export default async function StudentPage({ params }: StudentPageProps) {
  const { id } = await params;
  // TODO: Convert id, use find(), handle undefined and render all fields.
  return <main>Student ID: {id} (Records: {students.length})</main>;
}
