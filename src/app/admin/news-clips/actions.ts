"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdminSession } from "@/lib/adminAuth";
import { deleteCloudinaryAsset, getOptionalFile, uploadImageToCloudinary } from "@/lib/cloudinary";
import { createNewsClip, deleteNewsClip, getNewsClipById, slugify, updateNewsClip, type NewsClipFormInput } from "@/lib/newsClips";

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

function readOptionalDate(formData: FormData, field: string) {
  const value = readOptionalString(formData, field);
  if (!value) {
    return undefined;
  }
  const date = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`${field} must be a valid date`);
  }
  return date;
}

async function readNewsClipInput(formData: FormData, existing?: { imageUrl: string | null; imagePublicId: string | null }): Promise<NewsClipFormInput> {
  const orderValue = Number(formData.get("order") ?? 0);

  if (!Number.isFinite(orderValue)) {
    throw new Error("order must be a number");
  }

  const imageFile = getOptionalFile(formData, "image");
  const uploadedImage = imageFile ? await uploadImageToCloudinary(imageFile, "idf/news-clips") : undefined;
  const imageUrl = uploadedImage?.secureUrl ?? existing?.imageUrl;

  if (!imageUrl) {
    throw new Error("image is required");
  }

  return {
    title: readOptionalString(formData, "title"),
    slug: slugify(readRequiredString(formData, "slug")),
    imageUrl,
    imagePublicId: uploadedImage?.publicId ?? existing?.imagePublicId ?? undefined,
    caption: readOptionalString(formData, "caption"),
    newspaperName: readOptionalString(formData, "newspaperName"),
    publishedDate: readOptionalDate(formData, "publishedDate"),
    order: orderValue,
    active: formData.get("active") === "on"
  };
}

function revalidateNewsClipRoutes() {
  revalidatePath("/publications/news-clips");
  revalidatePath("/admin/news-clips");
}

export async function createNewsClipAction(formData: FormData) {
  await requireAdminSession();
  await createNewsClip(await readNewsClipInput(formData));
  revalidateNewsClipRoutes();
  redirect("/admin/news-clips?status=created");
}

export async function updateNewsClipAction(id: string, formData: FormData) {
  await requireAdminSession();
  const existing = await getNewsClipById(id);
  const hasNewImage = Boolean(getOptionalFile(formData, "image"));
  await updateNewsClip(id, await readNewsClipInput(formData, existing ?? undefined));
  if (hasNewImage) {
    await deleteCloudinaryAsset(existing?.imagePublicId);
  }
  revalidateNewsClipRoutes();
  redirect("/admin/news-clips?status=updated");
}

export async function deleteNewsClipAction(formData: FormData) {
  await requireAdminSession();
  const id = readRequiredString(formData, "id");
  const existing = await getNewsClipById(id);
  await deleteNewsClip(id);
  await deleteCloudinaryAsset(existing?.imagePublicId);
  revalidateNewsClipRoutes();
  redirect("/admin/news-clips?status=deleted");
}
