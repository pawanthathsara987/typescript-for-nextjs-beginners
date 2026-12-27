import type { ReactNode } from "react";
import AdminSidebar from "@/components/AdminSidebar";

export default function AdminLayout({ children }: { children: ReactNode }) {
  // TODO: Arrange the sidebar and children side by side.
  return <div><AdminSidebar />{children}</div>;
}
