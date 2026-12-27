"use client";

import { useRouter } from "next/navigation";

export default function StudentNavigation() {
  const router = useRouter();
  return (
    <div className="flex flex-wrap gap-3">
      <button className="bg-blue-600 text-white p-2 rounded" onClick={() => router.push("/students")}>
        Go to Students
      </button>
      <button className="bg-blue-600 text-white p-2 rounded" onClick={() => router.push("/dashboard")}>
        Go to Dashboard
      </button>
    </div>
  );
}
