"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createAnnualReport, deleteAnnualReport, getAnnualReportById, slugify, updateAnnualReport, type AnnualReportFormInput } from "@/lib/annualReports";
import { requireAdminSession } from "@/lib/adminAuth";
import { deleteCloudinaryAsset, getOptionalFile, uploadImageToCloudinary } from "@/lib/cloudinary";
import { normalizeRequiredPdfDocumentUrl } from "@/lib/pdfLinks";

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
    coverImageUrl: string | null;
    coverImagePublicId: string | null;
  }
): Promise<AnnualReportFormInput> {
  const orderValue = Number(formData.get("order") ?? 0);

  if (!Number.isFinite(orderValue)) {
    throw new Error("order must be a number");
  }

  const coverImageFile = getOptionalFile(formData, "coverImage");
  const uploadedCover = coverImageFile ? await uploadImageToCloudinary(coverImageFile, "idf/annual-reports/covers") : undefined;
  const pdfUrl = normalizeRequiredPdfDocumentUrl(readRequiredString(formData, "pdfUrl"), "Annual report PDF URL");

  return {
    title: readRequiredString(formData, "title"),
    slug: slugify(readRequiredString(formData, "slug")),
    yearLabel: readRequiredString(formData, "yearLabel"),
    pdfUrl,
    pdfPublicId: null,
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
  await requireAdminSession();
  await createAnnualReport(await readAnnualReportInput(formData));
  revalidateAnnualReportRoutes();
  redirect("/admin/annual-reports?status=created");
}

export async function updateAnnualReportAction(id: string, formData: FormData) {
  await requireAdminSession();
  const existing = await getAnnualReportById(id);
  const hasNewCover = Boolean(getOptionalFile(formData, "coverImage"));
  await updateAnnualReport(id, await readAnnualReportInput(formData, existing ?? undefined));
  if (hasNewCover) {
    await deleteCloudinaryAsset(existing?.coverImagePublicId);
  }
  revalidateAnnualReportRoutes();
  redirect("/admin/annual-reports?status=updated");
}

export async function deleteAnnualReportAction(formData: FormData) {
  await requireAdminSession();
  const id = readRequiredString(formData, "id");
  const existing = await getAnnualReportById(id);
  await deleteAnnualReport(id);
  await deleteCloudinaryAsset(existing?.coverImagePublicId);
  revalidateAnnualReportRoutes();
  redirect("/admin/annual-reports?status=deleted");
}
