import { notFound } from "next/navigation";

import { updateAnnualReportAction } from "@/app/admin/annual-reports/actions";
import { AnnualReportForm, type AnnualReportFormValues } from "@/components/admin/AnnualReportForm";
import { getAnnualReportById } from "@/lib/annualReports";

interface EditAnnualReportPageProps {
  params: {
    id: string;
  };
}

export const dynamic = "force-dynamic";

export default async function EditAnnualReportPage({ params }: EditAnnualReportPageProps) {
  const report = await getAnnualReportById(params.id);

  if (!report) {
    notFound();
  }

  const initialValues: AnnualReportFormValues = {
    title: report.title,
    slug: report.slug,
    yearLabel: report.yearLabel,
    pdfUrl: report.pdfUrl,
    pdfPublicId: report.pdfPublicId ?? "",
    coverImageUrl: report.coverImageUrl ?? "",
    coverImagePublicId: report.coverImagePublicId ?? "",
    order: report.order,
    active: report.active
  };
  const action = updateAnnualReportAction.bind(null, report.id);

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Edit Annual Report</h1>
        <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
          TODO: Protect this admin form with authentication before production.
        </p>
        <div className="mt-[24px]">
          <AnnualReportForm action={action} initialValues={initialValues} submitLabel="Update Annual Report" />
        </div>
      </div>
    </main>
  );
}
