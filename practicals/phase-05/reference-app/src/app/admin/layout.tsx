import type { ReactNode } from "react";
import AdminSidebar from "@/components/AdminSidebar";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-[60vh]">
      <AdminSidebar />
      <div className="flex-1 p-6">{children}</div>
    </div>
  );
}
