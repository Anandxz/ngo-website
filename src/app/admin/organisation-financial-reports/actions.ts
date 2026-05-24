"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { getOptionalFile, uploadPdfToCloudinary } from "@/lib/cloudinary";
import {
  createOrganisationFinancialReport,
  deleteOrganisationFinancialReport,
  slugify,
  updateOrganisationFinancialReport,
  type OrganisationFinancialReportFormInput
} from "@/lib/organisationFinancialReports";

function readRequiredString(formData: FormData, field: string) {
  const value = formData.get(field);
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`${field} is required`);
  }
  return value.trim();
}

function readOptionalString(formData: FormData, field: string) {
  const value = formData.get(field);
  if (typeof value !== "string") {
    return undefined;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

async function readOptionalPdfUpload(formData: FormData, field: string) {
  const file = getOptionalFile(formData, field);
  if (file) {
    return uploadPdfToCloudinary(file, "idf/organisation-financial-reports");
  }
  return undefined;
}

async function readOrganisationFinancialReportInput(formData: FormData): Promise<OrganisationFinancialReportFormInput> {
  const orderValue = Number(formData.get("order") ?? 0);

  if (!Number.isFinite(orderValue)) {
    throw new Error("order must be a number");
  }

  const receiptsPayments = await readOptionalPdfUpload(formData, "receiptsPaymentsFile");
  const incomeExpenditure = await readOptionalPdfUpload(formData, "incomeExpenditureFile");
  const balanceSheet = await readOptionalPdfUpload(formData, "balanceSheetFile");
  const itReturn = await readOptionalPdfUpload(formData, "itReturnFile");

  return {
    yearLabel: readRequiredString(formData, "yearLabel"),
    slug: slugify(readRequiredString(formData, "slug")),
    receiptsPaymentsUrl: receiptsPayments?.secureUrl ?? readOptionalString(formData, "receiptsPaymentsUrl"),
    receiptsPaymentsPublicId: receiptsPayments?.publicId ?? readOptionalString(formData, "receiptsPaymentsPublicId"),
    incomeExpenditureUrl: incomeExpenditure?.secureUrl ?? readOptionalString(formData, "incomeExpenditureUrl"),
    incomeExpenditurePublicId: incomeExpenditure?.publicId ?? readOptionalString(formData, "incomeExpenditurePublicId"),
    balanceSheetUrl: balanceSheet?.secureUrl ?? readOptionalString(formData, "balanceSheetUrl"),
    balanceSheetPublicId: balanceSheet?.publicId ?? readOptionalString(formData, "balanceSheetPublicId"),
    itReturnUrl: itReturn?.secureUrl ?? readOptionalString(formData, "itReturnUrl"),
    itReturnPublicId: itReturn?.publicId ?? readOptionalString(formData, "itReturnPublicId"),
    order: orderValue,
    active: formData.get("active") === "on"
  };
}

function revalidateOrganisationFinancialReportRoutes() {
  revalidatePath("/reports/organisation-financial-status");
  revalidatePath("/admin/organisation-financial-reports");
}

export async function createOrganisationFinancialReportAction(formData: FormData) {
  await createOrganisationFinancialReport(await readOrganisationFinancialReportInput(formData));
  revalidateOrganisationFinancialReportRoutes();
  redirect("/admin/organisation-financial-reports?status=created");
}

export async function updateOrganisationFinancialReportAction(id: string, formData: FormData) {
  await updateOrganisationFinancialReport(id, await readOrganisationFinancialReportInput(formData));
  revalidateOrganisationFinancialReportRoutes();
  redirect("/admin/organisation-financial-reports?status=updated");
}

export async function deleteOrganisationFinancialReportAction(formData: FormData) {
  const id = readRequiredString(formData, "id");
  await deleteOrganisationFinancialReport(id);
  revalidateOrganisationFinancialReportRoutes();
  redirect("/admin/organisation-financial-reports?status=deleted");
}
