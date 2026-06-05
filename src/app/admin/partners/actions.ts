"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { partnerCategories } from "@/data/partnerCategories";
import { requireAdminSession } from "@/lib/adminAuth";
import {
  createPartner,
  deletePartner,
  getPartnerById,
  slugify,
  updatePartner,
  type PartnerFormInput
} from "@/lib/partners";
import { deleteCloudinaryAsset, getOptionalFile, uploadImageToCloudinary } from "@/lib/cloudinary";

function readRequiredString(formData: FormData, field: string) {
  const value = formData.get(field);
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`${field} is required`);
  }
  return value.trim();
}

function readOptionalString(formData: FormData, field: string) {
  const value = formData.get(field);
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : undefined;
}

function readOptionalUrl(formData: FormData, field: string) {
  const value = formData.get(field);
  if (typeof value !== "string" || value.trim().length === 0) {
    return undefined;
  }
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      throw new Error();
    }
    return url.toString();
  } catch {
    throw new Error(`${field} must be a valid HTTP or HTTPS URL`);
  }
}

async function readPartnerInput(formData: FormData, existing?: { logoUrl: string | null; logoPublicId: string | null }): Promise<PartnerFormInput> {
  const category = readRequiredString(formData, "category");
  const orderValue = Number(formData.get("order") ?? 0);

  if (!partnerCategories.includes(category as (typeof partnerCategories)[number])) {
    throw new Error("category is invalid");
  }

  if (!Number.isFinite(orderValue)) {
    throw new Error("order must be a number");
  }

  const logoFile = getOptionalFile(formData, "logo");
  const uploadedLogo = logoFile ? await uploadImageToCloudinary(logoFile, "idf/partners") : undefined;

  return {
    name: readRequiredString(formData, "name"),
    slug: slugify(readRequiredString(formData, "slug")),
    category,
    logoUrl: uploadedLogo?.secureUrl ?? existing?.logoUrl ?? undefined,
    logoPublicId: uploadedLogo?.publicId ?? existing?.logoPublicId ?? undefined,
    websiteUrl: readOptionalUrl(formData, "websiteUrl"),
    order: orderValue,
    active: formData.get("active") === "on"
  };
}

function revalidatePartnerRoutes() {
  revalidatePath("/stakeholders/partners");
  revalidatePath("/admin/partners");
}

export async function createPartnerAction(formData: FormData) {
  await requireAdminSession();
  await createPartner(await readPartnerInput(formData));
  revalidatePartnerRoutes();
  redirect("/admin/partners?status=created");
}

export async function updatePartnerAction(id: string, formData: FormData) {
  await requireAdminSession();
  const existing = await getPartnerById(id);
  const hasNewLogo = Boolean(getOptionalFile(formData, "logo"));
  await updatePartner(id, await readPartnerInput(formData, existing ?? undefined));
  if (hasNewLogo) {
    await deleteCloudinaryAsset(existing?.logoPublicId);
  }
  revalidatePartnerRoutes();
  redirect("/admin/partners?status=updated");
}

export async function deletePartnerAction(formData: FormData) {
  await requireAdminSession();
  const id = readRequiredString(formData, "id");
  const existing = await getPartnerById(id);
  await deletePartner(id);
  await deleteCloudinaryAsset(existing?.logoPublicId);
  revalidatePartnerRoutes();
  redirect("/admin/partners?status=deleted");
}
