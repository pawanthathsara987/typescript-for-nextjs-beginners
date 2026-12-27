import Link from "next/link";

export default function AdminSidebar() {
  return (
    <aside className="bg-slate-800 text-white p-4 w-40 sm:w-56 shrink-0">
      <h2 className="text-xl font-bold mb-6">Admin Dashboard</h2>
      <nav className="flex flex-col gap-4">
        <Link href="/admin">Overview</Link>
        <Link href="/admin/users">Users</Link>
        <Link href="/admin/reports">Reports</Link>
      </nav>
    </aside>
  );
}
