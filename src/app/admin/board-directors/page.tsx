import Image from "next/image";
import Link from "next/link";

import { getAllBoardMembers } from "@/lib/boardMembers";
import { deleteBoardMemberAction } from "@/app/admin/board-directors/actions";
import { AdminDeleteButton } from "@/components/admin/AdminDeleteButton";
import { AdminStatusToast } from "@/components/admin/AdminStatusToast";

export const dynamic = "force-dynamic";

interface AdminBoardDirectorsPageProps {
  searchParams?: {
    status?: string;
  };
}

export default async function AdminBoardDirectorsPage({ searchParams }: AdminBoardDirectorsPageProps) {
  const members = await getAllBoardMembers();

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <AdminStatusToast status={searchParams?.status} />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-[16px]">
          <div>
            <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Board Directors</h1>
            <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
              TODO: Add admin authentication before production.
            </p>
          </div>
          <Link href="/admin/board-directors/new" className="rounded-[4px] bg-[#4d8783] px-[18px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white">
            Add Board Member
          </Link>
        </div>

        <div className="mt-[24px] overflow-x-auto rounded-[6px] border border-[#d9d9d9] bg-white">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead className="bg-[#4d8783] font-serifDisplay text-[13px] font-[900] text-white">
              <tr>
                <th className="px-[14px] py-[12px]">Image</th>
                <th className="px-[14px] py-[12px]">Name</th>
                <th className="px-[14px] py-[12px]">Designation</th>
                <th className="px-[14px] py-[12px]">Active</th>
                <th className="px-[14px] py-[12px]">Order</th>
                <th className="px-[14px] py-[12px]">Actions</th>
              </tr>
            </thead>
            <tbody className="font-body text-[13px] font-[700] text-black">
              {members.map((member) => (
                <tr key={member.id} className="border-b border-[#ececec]">
                  <td className="px-[14px] py-[10px]">
                    <Image
                      src={member.imageUrl || "https://placehold.co/80x80.png/e8eef0/24485d?text=IDF"}
                      alt={`${member.name} thumbnail`}
                      width={52}
                      height={52}
                      className="h-[52px] w-[52px] object-cover"
                    />
                  </td>
                  <td className="px-[14px] py-[10px]">{member.name}</td>
                  <td className="px-[14px] py-[10px]">{member.designation}</td>
                  <td className="px-[14px] py-[10px]">{member.active ? "Active" : "Inactive"}</td>
                  <td className="px-[14px] py-[10px]">{member.order}</td>
                  <td className="px-[14px] py-[10px]">
                    <div className="flex items-center gap-[8px]">
                      <Link href={`/admin/board-directors/${member.id}/edit`} className="rounded-[4px] border border-[#4d8783] px-[10px] py-[6px] text-[#4d8783]">
                        Edit
                      </Link>
                      <form action={deleteBoardMemberAction}>
                        <input type="hidden" name="id" value={member.id} />
                        <AdminDeleteButton />
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
              {members.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-[14px] py-[28px] text-center">
                    No board members found. Add the first board member.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
