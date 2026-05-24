import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { authOptions } from "@/auth";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export default async function AdminLoginPage() {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/admin");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4f7f7] px-[20px] py-[40px]">
      <section className="w-full max-w-[430px] rounded-[18px] border border-[#d7e3e3] bg-white p-[28px] shadow-[0_24px_70px_rgba(36,72,93,0.12)]">
        <p className="font-body text-[12px] font-[900] uppercase tracking-[0.18em] text-[#9a932e]">
          Secure admin
        </p>
        <h1 className="mt-[8px] font-serifDisplay text-[32px] font-[900] leading-[1.1] text-[#24485d]">
          Sign in to manage the website
        </h1>
        <p className="mt-[10px] font-body text-[14px] font-[700] leading-[1.6] text-[#53666b]">
          Use your administrator email and password to continue.
        </p>
        <AdminLoginForm />
      </section>
    </main>
  );
}
