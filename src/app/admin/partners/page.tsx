import Image from "next/image";
import Link from "next/link";

import { deletePartnerAction } from "@/app/admin/partners/actions";
import { AdminDeleteButton } from "@/components/admin/AdminDeleteButton";
import { AdminStatusToast } from "@/components/admin/AdminStatusToast";
import { partnerCategories } from "@/data/partnerCategories";
import { getAllPartners } from "@/lib/partners";

export const dynamic = "force-dynamic";

interface AdminPartnersPageProps {
  searchParams?: {
    category?: string;
    status?: string;
  };
}

export default async function AdminPartnersPage({ searchParams }: AdminPartnersPageProps) {
  const partners = await getAllPartners();
  const selectedCategory = searchParams?.category;
  const filteredPartners =
    selectedCategory && partnerCategories.includes(selectedCategory as (typeof partnerCategories)[number])
      ? partners.filter((partner) => partner.category === selectedCategory)
      : partners;

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <AdminStatusToast status={searchParams?.status} />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-[16px]">
          <div>
            <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Partners</h1>
            <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
              TODO: Add admin authentication before production.
            </p>
          </div>
          <Link href="/admin/partners/new" className="rounded-[4px] bg-[#4d8783] px-[18px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white">
            Add Partner
          </Link>
        </div>

        <div className="mt-[18px] flex flex-wrap gap-[8px]">
          <Link href="/admin/partners" className="rounded-[4px] border border-[#4d8783] px-[10px] py-[6px] font-body text-[12px] font-[700] text-[#4d8783]">
            All
          </Link>
          {partnerCategories.map((category) => (
            <Link key={category} href={`/admin/partners?category=${encodeURIComponent(category)}`} className="rounded-[4px] border border-[#4d8783] px-[10px] py-[6px] font-body text-[12px] font-[700] text-[#4d8783]">
              {category}
            </Link>
          ))}
        </div>

        <div className="mt-[24px] overflow-x-auto rounded-[6px] border border-[#d9d9d9] bg-white">
          <table className="w-full min-w-[920px] border-collapse text-left">
            <thead className="bg-[#4d8783] font-serifDisplay text-[13px] font-[900] text-white">
              <tr>
                <th className="px-[14px] py-[12px]">Logo</th>
                <th className="px-[14px] py-[12px]">Name</th>
                <th className="px-[14px] py-[12px]">Category</th>
                <th className="px-[14px] py-[12px]">Order</th>
                <th className="px-[14px] py-[12px]">Active</th>
                <th className="px-[14px] py-[12px]">Website</th>
                <th className="px-[14px] py-[12px]">Actions</th>
              </tr>
            </thead>
            <tbody className="font-body text-[13px] font-[700] text-black">
              {filteredPartners.map((partner) => (
                <tr key={partner.id} className="border-b border-[#ececec]">
                  <td className="px-[14px] py-[10px]">
                    <Image
                      src={partner.logoUrl || "https://placehold.co/120x60.png/e8eef0/24485d?text=Logo"}
                      alt={`${partner.name} logo thumbnail`}
                      width={92}
                      height={46}
                      className="h-[46px] w-[92px] object-contain"
                    />
                  </td>
                  <td className="px-[14px] py-[10px]">{partner.name}</td>
                  <td className="px-[14px] py-[10px]">{partner.category}</td>
                  <td className="px-[14px] py-[10px]">{partner.order}</td>
                  <td className="px-[14px] py-[10px]">{partner.active ? "Active" : "Inactive"}</td>
                  <td className="px-[14px] py-[10px]">
                    {partner.websiteUrl ? (
                      <Link href={partner.websiteUrl} target="_blank" rel="noreferrer" className="text-[#006bd8]">
                        Open
                      </Link>
                    ) : (
                      "None"
                    )}
                  </td>
                  <td className="px-[14px] py-[10px]">
                    <div className="flex items-center gap-[8px]">
                      <Link href={`/admin/partners/${partner.id}/edit`} className="rounded-[4px] border border-[#4d8783] px-[10px] py-[6px] text-[#4d8783]">
                        Edit
                      </Link>
                      <form action={deletePartnerAction}>
                        <input type="hidden" name="id" value={partner.id} />
                        <AdminDeleteButton />
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredPartners.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-[14px] py-[28px] text-center">
                    No partners found. Add the first partner.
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
