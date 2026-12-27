import type { ReactNode } from "react";
import Sidebar from "@/components/Sidebar";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-[60vh]">
      <Sidebar />
      <div className="flex-1 p-6">{children}</div>
    </div>
  );
}
