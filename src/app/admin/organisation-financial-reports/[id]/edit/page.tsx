import { notFound } from "next/navigation";

import { updateOrganisationFinancialReportAction } from "@/app/admin/organisation-financial-reports/actions";
import {
  OrganisationFinancialReportForm,
  type OrganisationFinancialReportFormValues
} from "@/components/admin/OrganisationFinancialReportForm";
import { getOrganisationFinancialReportById } from "@/lib/organisationFinancialReports";

interface EditOrganisationFinancialReportPageProps {
  params: {
    id: string;
  };
}

export const dynamic = "force-dynamic";

export default async function EditOrganisationFinancialReportPage({ params }: EditOrganisationFinancialReportPageProps) {
  const report = await getOrganisationFinancialReportById(params.id);

  if (!report) {
    notFound();
  }

  const initialValues: OrganisationFinancialReportFormValues = {
    yearLabel: report.yearLabel,
    slug: report.slug,
    receiptsPaymentsUrl: report.receiptsPaymentsUrl ?? "",
    receiptsPaymentsPublicId: report.receiptsPaymentsPublicId ?? "",
    incomeExpenditureUrl: report.incomeExpenditureUrl ?? "",
    incomeExpenditurePublicId: report.incomeExpenditurePublicId ?? "",
    balanceSheetUrl: report.balanceSheetUrl ?? "",
    balanceSheetPublicId: report.balanceSheetPublicId ?? "",
    itReturnUrl: report.itReturnUrl ?? "",
    itReturnPublicId: report.itReturnPublicId ?? "",
    order: report.order,
    active: report.active
  };
  const action = updateOrganisationFinancialReportAction.bind(null, report.id);

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Edit Organisation Financial Report</h1>
        <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
          TODO: Protect this admin form with authentication before production.
        </p>
        <div className="mt-[24px]">
          <OrganisationFinancialReportForm action={action} initialValues={initialValues} submitLabel="Update Financial Report" />
        </div>
      </div>
    </main>
  );
}
