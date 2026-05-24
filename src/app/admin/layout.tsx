import type { ReactNode } from "react";
import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import { AdminLogoutButton } from "@/components/admin/AdminLogoutButton";

interface AdminLayoutProps {
  children: ReactNode;
}

export default async function AdminLayout({ children }: AdminLayoutProps) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return children;
  }

  return (
    <div className="min-h-screen bg-[#f4f7f7]">
      <header className="border-b border-[#d7e3e3] bg-white px-[20px] py-[14px] shadow-[0_10px_30px_rgba(36,72,93,0.06)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-[12px] md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-body text-[12px] font-[900] uppercase tracking-[0.18em] text-[#9a932e]">
              Admin dashboard
            </p>
            <p className="mt-[3px] font-body text-[14px] font-[800] text-[#24485d]">
              Signed in as {session.user.email ?? session.user.name ?? "Admin"}
            </p>
          </div>
          <AdminLogoutButton />
        </div>
      </header>
      {children}
    </div>
  );
}
