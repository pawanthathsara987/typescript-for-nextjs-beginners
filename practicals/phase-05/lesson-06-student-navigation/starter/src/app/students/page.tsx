import { students } from "@/lib/students";
// TODO: Import Link and StudentNavigation.
export default function StudentsPage() {
  return (
    <main>
      <h1>Student Management</h1>
      {/* TODO: Render each student and a dynamic details link. */}
      <p>Students: {students.length}</p>
    </main>
  );
}
