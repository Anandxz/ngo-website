import Image from "next/image";
import Link from "next/link";

import { deleteAnnualReportAction } from "@/app/admin/annual-reports/actions";
import { AdminDeleteButton } from "@/components/admin/AdminDeleteButton";
import { AdminStatusToast } from "@/components/admin/AdminStatusToast";
import { getAllAnnualReports } from "@/lib/annualReports";

export const dynamic = "force-dynamic";

interface AdminAnnualReportsPageProps {
  searchParams?: {
    status?: string;
  };
}

export default async function AdminAnnualReportsPage({ searchParams }: AdminAnnualReportsPageProps) {
  const reports = await getAllAnnualReports();

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <AdminStatusToast status={searchParams?.status} />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-[16px]">
          <div>
            <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Annual Reports</h1>
            <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
              TODO: Add admin authentication before production.
            </p>
          </div>
          <Link href="/admin/annual-reports/new" className="rounded-[4px] bg-[#4d8783] px-[18px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white">
            Add Annual Report
          </Link>
        </div>

        <div className="mt-[24px] overflow-x-auto rounded-[6px] border border-[#d9d9d9] bg-white">
          <table className="w-full min-w-[920px] border-collapse text-left">
            <thead className="bg-[#4d8783] font-serifDisplay text-[13px] font-[900] text-white">
              <tr>
                <th className="px-[14px] py-[12px]">Cover</th>
                <th className="px-[14px] py-[12px]">Title</th>
                <th className="px-[14px] py-[12px]">Year</th>
                <th className="px-[14px] py-[12px]">PDF</th>
                <th className="px-[14px] py-[12px]">Order</th>
                <th className="px-[14px] py-[12px]">Active</th>
                <th className="px-[14px] py-[12px]">Actions</th>
              </tr>
            </thead>
            <tbody className="font-body text-[13px] font-[700] text-black">
              {reports.map((report) => (
                <tr key={report.id} className="border-b border-[#ececec]">
                  <td className="px-[14px] py-[12px]">
                    {report.coverImageUrl ? (
                      <div className="relative h-[74px] w-[58px] overflow-hidden rounded-[3px] bg-[#edf3f3]">
                        <Image src={report.coverImageUrl} alt={`${report.title} cover`} fill sizes="58px" className="object-contain" />
                      </div>
                    ) : (
                      <span>-</span>
                    )}
                  </td>
                  <td className="max-w-[260px] px-[14px] py-[12px]">{report.title}</td>
                  <td className="px-[14px] py-[12px]">{report.yearLabel}</td>
                  <td className="px-[14px] py-[12px]">
                    <a href={report.pdfUrl} target="_blank" rel="noreferrer" className="text-[#0066b3]">
                      Open PDF
                    </a>
                  </td>
                  <td className="px-[14px] py-[12px]">{report.order}</td>
                  <td className="px-[14px] py-[12px]">{report.active ? "Active" : "Inactive"}</td>
                  <td className="px-[14px] py-[12px]">
                    <div className="flex items-center gap-[8px]">
                      <Link href={`/admin/annual-reports/${report.id}/edit`} className="rounded-[4px] border border-[#4d8783] px-[10px] py-[6px] text-[#4d8783]">
                        Edit
                      </Link>
                      <form action={deleteAnnualReportAction}>
                        <input type="hidden" name="id" value={report.id} />
                        <AdminDeleteButton />
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
              {reports.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-[14px] py-[28px] text-center">
                    No annual reports found. Add the first annual report.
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
