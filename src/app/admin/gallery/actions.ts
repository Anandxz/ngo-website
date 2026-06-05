"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdminSession } from "@/lib/adminAuth";
import { deleteCloudinaryAsset, getOptionalFile, uploadImageToCloudinary } from "@/lib/cloudinary";
import {
  createGalleryImage,
  createGalleryTopic,
  deleteGalleryImage,
  deleteGalleryTopic,
  getGalleryImageById,
  getGalleryTopicById,
  slugify,
  updateGalleryImage,
  updateGalleryTopic,
  type GalleryImageFormInput,
  type GalleryTopicFormInput
} from "@/lib/gallery";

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

function readOrder(formData: FormData) {
  const orderValue = Number(formData.get("order") ?? 0);
  if (!Number.isFinite(orderValue)) {
    throw new Error("order must be a number");
  }
  return orderValue;
}

function readTopicInput(formData: FormData): GalleryTopicFormInput {
  return {
    title: readRequiredString(formData, "title"),
    slug: slugify(readRequiredString(formData, "slug")),
    order: readOrder(formData),
    active: formData.get("active") === "on"
  };
}

async function readImageInput(formData: FormData, existing?: { imageUrl: string | null; imagePublicId: string | null }): Promise<GalleryImageFormInput> {
  const imageFile = getOptionalFile(formData, "image");
  const uploadedImage = imageFile ? await uploadImageToCloudinary(imageFile, "idf/gallery") : undefined;
  const imageUrl = uploadedImage?.secureUrl ?? existing?.imageUrl;

  if (!imageUrl) {
    throw new Error("image is required");
  }

  return {
    topicId: readRequiredString(formData, "topicId"),
    imageUrl,
    imagePublicId: uploadedImage?.publicId ?? existing?.imagePublicId ?? undefined,
    altText: readOptionalString(formData, "altText"),
    caption: readOptionalString(formData, "caption"),
    order: readOrder(formData),
    active: formData.get("active") === "on"
  };
}

function revalidateGalleryRoutes() {
  revalidatePath("/gallery/pictures");
  revalidatePath("/admin/gallery");
}

export async function createGalleryTopicAction(formData: FormData) {
  await requireAdminSession();
  const topic = await createGalleryTopic(readTopicInput(formData));
  revalidateGalleryRoutes();
  redirect(`/admin/gallery/${topic.id}/edit?status=created`);
}

export async function updateGalleryTopicAction(id: string, formData: FormData) {
  await requireAdminSession();
  await updateGalleryTopic(id, readTopicInput(formData));
  revalidateGalleryRoutes();
  redirect("/admin/gallery?status=updated");
}

export async function deleteGalleryTopicAction(formData: FormData) {
  await requireAdminSession();
  const id = readRequiredString(formData, "id");
  const existing = await getGalleryTopicById(id);
  await deleteGalleryTopic(id);
  await Promise.all(existing?.images.map((image) => deleteCloudinaryAsset(image.imagePublicId)) ?? []);
  revalidateGalleryRoutes();
  redirect("/admin/gallery?status=deleted");
}

export async function createGalleryImageAction(formData: FormData) {
  await requireAdminSession();
  const input = await readImageInput(formData);
  await createGalleryImage(input);
  revalidateGalleryRoutes();
  redirect(`/admin/gallery/${input.topicId}/edit?status=image-created`);
}

export async function updateGalleryImageAction(id: string, formData: FormData) {
  await requireAdminSession();
  const existing = await getGalleryImageById(id);
  const hasNewImage = Boolean(getOptionalFile(formData, "image"));
  const input = await readImageInput(formData, existing ?? undefined);
  await updateGalleryImage(id, input);
  if (hasNewImage) {
    await deleteCloudinaryAsset(existing?.imagePublicId);
  }
  revalidateGalleryRoutes();
  redirect(`/admin/gallery/${input.topicId}/edit?status=image-updated`);
}

export async function deleteGalleryImageAction(formData: FormData) {
  await requireAdminSession();
  const id = readRequiredString(formData, "id");
  const topicId = readRequiredString(formData, "topicId");
  const existing = await getGalleryImageById(id);
  await deleteGalleryImage(id);
  await deleteCloudinaryAsset(existing?.imagePublicId);
  revalidateGalleryRoutes();
  redirect(`/admin/gallery/${topicId}/edit?status=image-deleted`);
}
