import Link from "next/link";
import StudentNavigation from "@/components/StudentNavigation";
import { students } from "@/lib/students";

export default function StudentsPage() {
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-bold">Student Management</h1>
      <StudentNavigation />
      {students.map(student => (
        <article key={student.id} className="border rounded-lg p-4">
          <h2>{student.name}</h2>
          <p>{student.course}</p>
          <Link className="text-blue-600" href={`/students/${student.id}`}>View Details</Link>
        </article>
      ))}
    </main>
  );
}
