import Link from "next/link";

import { deleteOrganisationFinancialReportAction } from "@/app/admin/organisation-financial-reports/actions";
import { AdminDeleteButton } from "@/components/admin/AdminDeleteButton";
import { AdminStatusToast } from "@/components/admin/AdminStatusToast";
import { getAllOrganisationFinancialReports } from "@/lib/organisationFinancialReports";

export const dynamic = "force-dynamic";

interface AdminOrganisationFinancialReportsPageProps {
  searchParams?: {
    status?: string;
  };
}

export default async function AdminOrganisationFinancialReportsPage({ searchParams }: AdminOrganisationFinancialReportsPageProps) {
  const reports = await getAllOrganisationFinancialReports();

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <AdminStatusToast status={searchParams?.status} />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-[16px]">
          <div>
            <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Organisation Financial Reports</h1>
            <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
              TODO: Add admin authentication before production.
            </p>
          </div>
          <Link href="/admin/organisation-financial-reports/new" className="rounded-[4px] bg-[#4d8783] px-[18px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white">
            Add Financial Report
          </Link>
        </div>

        <div className="mt-[24px] overflow-x-auto rounded-[6px] border border-[#d9d9d9] bg-white">
          <table className="w-full min-w-[920px] border-collapse text-left">
            <thead className="bg-[#4d8783] font-serifDisplay text-[13px] font-[900] text-white">
              <tr>
                <th className="px-[14px] py-[12px]">Year</th>
                <th className="px-[14px] py-[12px]">Receipts</th>
                <th className="px-[14px] py-[12px]">Income</th>
                <th className="px-[14px] py-[12px]">Balance</th>
                <th className="px-[14px] py-[12px]">IT Return</th>
                <th className="px-[14px] py-[12px]">Order</th>
                <th className="px-[14px] py-[12px]">Active</th>
                <th className="px-[14px] py-[12px]">Actions</th>
              </tr>
            </thead>
            <tbody className="font-body text-[13px] font-[700] text-black">
              {reports.map((report) => (
                <tr key={report.id} className="border-b border-[#ececec]">
                  <td className="px-[14px] py-[12px]">{report.yearLabel}</td>
                  <td className="px-[14px] py-[12px]">{report.receiptsPaymentsUrl ? "Uploaded" : "-"}</td>
                  <td className="px-[14px] py-[12px]">{report.incomeExpenditureUrl ? "Uploaded" : "-"}</td>
                  <td className="px-[14px] py-[12px]">{report.balanceSheetUrl ? "Uploaded" : "-"}</td>
                  <td className="px-[14px] py-[12px]">{report.itReturnUrl ? "Uploaded" : "-"}</td>
                  <td className="px-[14px] py-[12px]">{report.order}</td>
                  <td className="px-[14px] py-[12px]">{report.active ? "Active" : "Inactive"}</td>
                  <td className="px-[14px] py-[12px]">
                    <div className="flex items-center gap-[8px]">
                      <Link href={`/admin/organisation-financial-reports/${report.id}/edit`} className="rounded-[4px] border border-[#4d8783] px-[10px] py-[6px] text-[#4d8783]">
                        Edit
                      </Link>
                      <form action={deleteOrganisationFinancialReportAction}>
                        <input type="hidden" name="id" value={report.id} />
                        <AdminDeleteButton />
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
              {reports.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-[14px] py-[28px] text-center">
                    No financial reports found. Add the first financial report.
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
