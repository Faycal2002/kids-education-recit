import type { Metadata } from "next";
import Sidebar from "@/components/dashboard/Sidebar";

export const metadata: Metadata = {
  title: "Dashboard — Hissa AI",
};

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <div className="relative min-h-screen lg:pl-64">
      <div className="pointer-events-none fixed top-0 right-0 h-[420px] w-[620px] rounded-full bg-primary/15 blur-[120px]" />
      <Sidebar />
      <main className="relative">{children}</main>
    </div>
  );
}
