import Image from "next/image";
import Link from "next/link";

import { deleteCaseStudyAction } from "@/app/admin/case-studies/actions";
import { AdminDeleteButton } from "@/components/admin/AdminDeleteButton";
import { AdminStatusToast } from "@/components/admin/AdminStatusToast";
import { getAllCaseStudies } from "@/lib/caseStudies";

export const dynamic = "force-dynamic";

interface AdminCaseStudiesPageProps {
  searchParams?: {
    status?: string;
  };
}

export default async function AdminCaseStudiesPage({ searchParams }: AdminCaseStudiesPageProps) {
  const caseStudies = await getAllCaseStudies();

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <AdminStatusToast status={searchParams?.status} />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-[16px]">
          <div>
            <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Case Studies</h1>
            <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
              TODO: Add admin authentication before production.
            </p>
          </div>
          <Link href="/admin/case-studies/new" className="rounded-[4px] bg-[#4d8783] px-[18px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white">
            Add Case Study
          </Link>
        </div>

        <div className="mt-[24px] overflow-x-auto rounded-[6px] border border-[#d9d9d9] bg-white">
          <table className="w-full min-w-[920px] border-collapse text-left">
            <thead className="bg-[#4d8783] font-serifDisplay text-[13px] font-[900] text-white">
              <tr>
                <th className="px-[14px] py-[12px]">Thumbnail</th>
                <th className="px-[14px] py-[12px]">Title</th>
                <th className="px-[14px] py-[12px]">Slug</th>
                <th className="px-[14px] py-[12px]">Category</th>
                <th className="px-[14px] py-[12px]">Order</th>
                <th className="px-[14px] py-[12px]">Active</th>
                <th className="px-[14px] py-[12px]">Actions</th>
              </tr>
            </thead>
            <tbody className="font-body text-[13px] font-[700] text-black">
              {caseStudies.map((caseStudy) => (
                <tr key={caseStudy.id} className="border-b border-[#ececec]">
                  <td className="px-[14px] py-[12px]">
                    <div className="relative h-[54px] w-[64px] overflow-hidden rounded-[3px] bg-[#edf3f3]">
                      <Image
                        src={caseStudy.featuredImageUrl || `https://placehold.co/128x108.png/e8eef0/24485d?text=${encodeURIComponent(caseStudy.title)}`}
                        alt={caseStudy.title}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                  </td>
                  <td className="max-w-[260px] px-[14px] py-[12px]">{caseStudy.title}</td>
                  <td className="px-[14px] py-[12px] text-[#0066b3]">{caseStudy.slug}</td>
                  <td className="px-[14px] py-[12px]">{caseStudy.category || "-"}</td>
                  <td className="px-[14px] py-[12px]">{caseStudy.order}</td>
                  <td className="px-[14px] py-[12px]">{caseStudy.active ? "Active" : "Inactive"}</td>
                  <td className="px-[14px] py-[12px]">
                    <div className="flex items-center gap-[8px]">
                      <Link href={`/admin/case-studies/${caseStudy.id}/edit`} className="rounded-[4px] border border-[#4d8783] px-[10px] py-[6px] text-[#4d8783]">
                        Edit
                      </Link>
                      <form action={deleteCaseStudyAction}>
                        <input type="hidden" name="id" value={caseStudy.id} />
                        <AdminDeleteButton />
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
              {caseStudies.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-[14px] py-[28px] text-center">
                    No case studies found. Add the first case study.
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
