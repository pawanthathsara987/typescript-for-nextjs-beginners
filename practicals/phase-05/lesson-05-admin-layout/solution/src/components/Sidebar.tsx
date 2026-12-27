import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="bg-slate-800 text-white p-4 w-40 sm:w-56 shrink-0">
      <h2 className="text-xl font-bold mb-6">Dashboard</h2>
      <nav className="flex flex-col gap-4">
        <Link href="/dashboard">Overview</Link>
        <Link href="/dashboard/settings">Settings</Link>
      </nav>
    </aside>
  );
}
