import Link from "next/link";
import { students } from "@/lib/students";

type StudentPageProps = { params: Promise<{ id: string }> };

export default async function StudentPage({ params }: StudentPageProps) {
  const { id } = await params;
  const student = students.find(item => item.id === Number(id));

  if (!student) return <main><h1>Student Not Found!</h1><Link href="/students">Back to Students</Link></main>;

  return (
    <main className="space-y-2">
      <h1 className="text-2xl font-bold">Student Details</h1>
      <p>Student ID: {student.id}</p>
      <p>Name: {student.name}</p>
      <p>Course: {student.course}</p>
      <Link className="text-blue-600" href="/students">Back to Students</Link>
    </main>
  );
}
