import Link from "next/link";

import { deleteDonorAction } from "@/app/admin/donors/actions";
import { AdminDeleteButton } from "@/components/admin/AdminDeleteButton";
import { AdminStatusToast } from "@/components/admin/AdminStatusToast";
import { donorCategories } from "@/data/donorCategories";
import { getAllDonors } from "@/lib/donors";

export const dynamic = "force-dynamic";

interface AdminDonorsPageProps {
  searchParams?: {
    category?: string;
    status?: string;
  };
}

export default async function AdminDonorsPage({ searchParams }: AdminDonorsPageProps) {
  const donors = await getAllDonors();
  const selectedCategory = searchParams?.category;
  const filteredDonors =
    selectedCategory && donorCategories.includes(selectedCategory as (typeof donorCategories)[number])
      ? donors.filter((donor) => donor.category === selectedCategory)
      : donors;

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <AdminStatusToast status={searchParams?.status} />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-[16px]">
          <div>
            <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Donors</h1>
            <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
              TODO: Add admin authentication before production.
            </p>
          </div>
          <Link href="/admin/donors/new" className="rounded-[4px] bg-[#4d8783] px-[18px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white">
            Add Donor
          </Link>
        </div>

        <div className="mt-[18px] flex flex-wrap gap-[8px]">
          <Link href="/admin/donors" className="rounded-[4px] border border-[#4d8783] px-[10px] py-[6px] font-body text-[12px] font-[700] text-[#4d8783]">
            All
          </Link>
          {donorCategories.map((category) => (
            <Link key={category} href={`/admin/donors?category=${encodeURIComponent(category)}`} className="rounded-[4px] border border-[#4d8783] px-[10px] py-[6px] font-body text-[12px] font-[700] text-[#4d8783]">
              {category}
            </Link>
          ))}
        </div>

        <div className="mt-[24px] overflow-x-auto rounded-[6px] border border-[#d9d9d9] bg-white">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead className="bg-[#4d8783] font-serifDisplay text-[13px] font-[900] text-white">
              <tr>
                <th className="px-[14px] py-[12px]">Name</th>
                <th className="px-[14px] py-[12px]">Category</th>
                <th className="px-[14px] py-[12px]">Order</th>
                <th className="px-[14px] py-[12px]">Active</th>
                <th className="px-[14px] py-[12px]">Actions</th>
              </tr>
            </thead>
            <tbody className="font-body text-[13px] font-[700] text-black">
              {filteredDonors.map((donor) => (
                <tr key={donor.id} className="border-b border-[#ececec]">
                  <td className="px-[14px] py-[12px]">{donor.name}</td>
                  <td className="px-[14px] py-[12px]">{donor.category}</td>
                  <td className="px-[14px] py-[12px]">{donor.order}</td>
                  <td className="px-[14px] py-[12px]">{donor.active ? "Active" : "Inactive"}</td>
                  <td className="px-[14px] py-[12px]">
                    <div className="flex items-center gap-[8px]">
                      <Link href={`/admin/donors/${donor.id}/edit`} className="rounded-[4px] border border-[#4d8783] px-[10px] py-[6px] text-[#4d8783]">
                        Edit
                      </Link>
                      <form action={deleteDonorAction}>
                        <input type="hidden" name="id" value={donor.id} />
                        <AdminDeleteButton />
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredDonors.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-[14px] py-[28px] text-center">
                    No donors found. Add the first donor.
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
