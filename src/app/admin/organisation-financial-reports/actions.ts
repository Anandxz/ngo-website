"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdminSession } from "@/lib/adminAuth";
import {
  createOrganisationFinancialReport,
  deleteOrganisationFinancialReport,
  slugify,
  updateOrganisationFinancialReport,
  type OrganisationFinancialReportFormInput
} from "@/lib/organisationFinancialReports";
import { normalizeOptionalPdfDocumentUrl } from "@/lib/pdfLinks";

function readRequiredString(formData: FormData, field: string) {
  const value = formData.get(field);
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`${field} is required`);
  }
  return value.trim();
}

function readOptionalPdfUrl(formData: FormData, field: string, fieldLabel: string) {
  const value = formData.get(field);
  if (typeof value !== "string") {
    return undefined;
  }
  return normalizeOptionalPdfDocumentUrl(value, fieldLabel);
}

function readOrganisationFinancialReportInput(formData: FormData): OrganisationFinancialReportFormInput {
  const orderValue = Number(formData.get("order") ?? 0);

  if (!Number.isFinite(orderValue)) {
    throw new Error("order must be a number");
  }

  return {
    yearLabel: readRequiredString(formData, "yearLabel"),
    slug: slugify(readRequiredString(formData, "slug")),
    receiptsPaymentsUrl: readOptionalPdfUrl(formData, "receiptsPaymentsUrl", "Receipts and Payments PDF URL"),
    receiptsPaymentsPublicId: null,
    incomeExpenditureUrl: readOptionalPdfUrl(formData, "incomeExpenditureUrl", "Income and Expenditure PDF URL"),
    incomeExpenditurePublicId: null,
    balanceSheetUrl: readOptionalPdfUrl(formData, "balanceSheetUrl", "Balance Sheet PDF URL"),
    balanceSheetPublicId: null,
    itReturnUrl: readOptionalPdfUrl(formData, "itReturnUrl", "IT Return PDF URL"),
    itReturnPublicId: null,
    order: orderValue,
    active: formData.get("active") === "on"
  };
}

function revalidateOrganisationFinancialReportRoutes() {
  revalidatePath("/reports/organisation-financial-status");
  revalidatePath("/admin/organisation-financial-reports");
}

export async function createOrganisationFinancialReportAction(formData: FormData) {
  await requireAdminSession();
  await createOrganisationFinancialReport(readOrganisationFinancialReportInput(formData));
  revalidateOrganisationFinancialReportRoutes();
  redirect("/admin/organisation-financial-reports?status=created");
}

export async function updateOrganisationFinancialReportAction(id: string, formData: FormData) {
  await requireAdminSession();
  await updateOrganisationFinancialReport(id, readOrganisationFinancialReportInput(formData));
  revalidateOrganisationFinancialReportRoutes();
  redirect("/admin/organisation-financial-reports?status=updated");
}

export async function deleteOrganisationFinancialReportAction(formData: FormData) {
  await requireAdminSession();
  const id = readRequiredString(formData, "id");
  await deleteOrganisationFinancialReport(id);
  revalidateOrganisationFinancialReportRoutes();
  redirect("/admin/organisation-financial-reports?status=deleted");
}
