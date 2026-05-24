"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createAnnualReport, deleteAnnualReport, getAnnualReportById, slugify, updateAnnualReport, type AnnualReportFormInput } from "@/lib/annualReports";
import { deleteCloudinaryAsset, getOptionalFile, uploadImageToCloudinary, uploadPdfToCloudinary } from "@/lib/cloudinary";

function readRequiredString(formData: FormData, field: string) {
  const value = formData.get(field);
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`${field} is required`);
  }
  return value.trim();
}

async function readAnnualReportInput(
  formData: FormData,
  existing?: {
    pdfUrl: string | null;
    pdfPublicId: string | null;
    coverImageUrl: string | null;
    coverImagePublicId: string | null;
  }
): Promise<AnnualReportFormInput> {
  const orderValue = Number(formData.get("order") ?? 0);

  if (!Number.isFinite(orderValue)) {
    throw new Error("order must be a number");
  }

  const pdfFile = getOptionalFile(formData, "pdfFile");
  const uploadedPdf = pdfFile ? await uploadPdfToCloudinary(pdfFile, "idf/annual-reports/pdfs") : undefined;
  const coverImageFile = getOptionalFile(formData, "coverImage");
  const uploadedCover = coverImageFile ? await uploadImageToCloudinary(coverImageFile, "idf/annual-reports/covers") : undefined;
  const pdfUrl = uploadedPdf?.secureUrl ?? existing?.pdfUrl;

  if (!pdfUrl) {
    throw new Error("PDF upload is required.");
  }

  return {
    title: readRequiredString(formData, "title"),
    slug: slugify(readRequiredString(formData, "slug")),
    yearLabel: readRequiredString(formData, "yearLabel"),
    pdfUrl,
    pdfPublicId: uploadedPdf?.publicId ?? existing?.pdfPublicId ?? undefined,
    coverImageUrl: uploadedCover?.secureUrl ?? existing?.coverImageUrl ?? undefined,
    coverImagePublicId: uploadedCover?.publicId ?? existing?.coverImagePublicId ?? undefined,
    order: orderValue,
    active: formData.get("active") === "on"
  };
}

function revalidateAnnualReportRoutes() {
  revalidatePath("/reports/annual-reports");
  revalidatePath("/admin/annual-reports");
}

export async function createAnnualReportAction(formData: FormData) {
  await createAnnualReport(await readAnnualReportInput(formData));
  revalidateAnnualReportRoutes();
  redirect("/admin/annual-reports?status=created");
}

export async function updateAnnualReportAction(id: string, formData: FormData) {
  const existing = await getAnnualReportById(id);
  const hasNewCover = Boolean(getOptionalFile(formData, "coverImage"));
  const hasNewPdf = Boolean(getOptionalFile(formData, "pdfFile"));
  await updateAnnualReport(id, await readAnnualReportInput(formData, existing ?? undefined));
  if (hasNewCover) {
    await deleteCloudinaryAsset(existing?.coverImagePublicId);
  }
  if (hasNewPdf) {
    await deleteCloudinaryAsset(existing?.pdfPublicId, "raw");
  }
  revalidateAnnualReportRoutes();
  redirect("/admin/annual-reports?status=updated");
}

export async function deleteAnnualReportAction(formData: FormData) {
  const id = readRequiredString(formData, "id");
  const existing = await getAnnualReportById(id);
  await deleteAnnualReport(id);
  await deleteCloudinaryAsset(existing?.coverImagePublicId);
  await deleteCloudinaryAsset(existing?.pdfPublicId, "raw");
  revalidateAnnualReportRoutes();
  redirect("/admin/annual-reports?status=deleted");
}
