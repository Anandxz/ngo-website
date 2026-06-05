"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdminSession } from "@/lib/adminAuth";
import { deleteCloudinaryAsset, getOptionalFile, uploadImageToCloudinary } from "@/lib/cloudinary";
import {
  getHomepageHeroSlideById,
  getHomepageMediaById,
  updateHomepageHeroSlide,
  updateHomepageMedia,
  type HomepageHeroSlideInput,
  type HomepageMediaInput
} from "@/lib/homepageMedia";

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

async function readHeroSlideInput(
  formData: FormData,
  existing: { slot: string; imageUrl: string | null; imagePublicId: string | null; order: number }
): Promise<{ input: HomepageHeroSlideInput; oldPublicIdToDelete?: string | null }> {
  const clearImage = formData.get("clearImage") === "on";
  const imageFile = clearImage ? undefined : getOptionalFile(formData, "image");
  const uploadedImage = imageFile ? await uploadImageToCloudinary(imageFile, "idf/homepage/hero") : undefined;

  if (clearImage) {
    return {
      input: {
        slot: existing.slot,
        title: readRequiredString(formData, "title"),
        altText: readRequiredString(formData, "altText"),
        imageUrl: null,
        imagePublicId: null,
        order: existing.order,
        active: formData.get("active") === "on"
      },
      oldPublicIdToDelete: existing.imagePublicId
    };
  }

  return {
    input: {
      slot: existing.slot,
      title: readRequiredString(formData, "title"),
      altText: readRequiredString(formData, "altText"),
      imageUrl: uploadedImage?.secureUrl ?? existing.imageUrl,
      imagePublicId: uploadedImage?.publicId ?? existing.imagePublicId,
      order: existing.order,
      active: formData.get("active") === "on"
    },
    oldPublicIdToDelete: uploadedImage ? existing.imagePublicId : undefined
  };
}

async function readHomepageMediaInput(
  formData: FormData,
  existing: { imageUrl: string | null; imagePublicId: string | null; altText: string | null }
): Promise<{ input: HomepageMediaInput; oldPublicIdToDelete?: string | null }> {
  const clearImage = formData.get("clearImage") === "on";
  const imageFile = clearImage ? undefined : getOptionalFile(formData, "image");
  const uploadedImage = imageFile ? await uploadImageToCloudinary(imageFile, "idf/homepage/media") : undefined;

  if (clearImage) {
    return {
      input: {
        imageUrl: null,
        imagePublicId: null,
        altText: readOptionalString(formData, "altText") ?? existing.altText,
        active: formData.get("active") === "on"
      },
      oldPublicIdToDelete: existing.imagePublicId
    };
  }

  return {
    input: {
      imageUrl: uploadedImage?.secureUrl ?? existing.imageUrl,
      imagePublicId: uploadedImage?.publicId ?? existing.imagePublicId,
      altText: readOptionalString(formData, "altText") ?? existing.altText,
      active: formData.get("active") === "on"
    },
    oldPublicIdToDelete: uploadedImage ? existing.imagePublicId : undefined
  };
}

function revalidateHomepageRoutes() {
  revalidatePath("/");
  revalidatePath("/admin/homepage");
}

export async function createHomepageHeroSlideAction(_formData: FormData) {
  await requireAdminSession();
  throw new Error("Homepage hero slides are fixed slots. Edit one of the existing 5 slots instead.");
}

export async function updateHomepageHeroSlideAction(id: string, formData: FormData) {
  await requireAdminSession();
  const existing = await getHomepageHeroSlideById(id);
  if (!existing) {
    throw new Error("Homepage hero slide not found.");
  }

  const { input, oldPublicIdToDelete } = await readHeroSlideInput(formData, existing);
  await updateHomepageHeroSlide(id, input);
  await deleteCloudinaryAsset(oldPublicIdToDelete);

  revalidateHomepageRoutes();
  redirect("/admin/homepage?status=updated");
}

export async function deleteHomepageHeroSlideAction(formData: FormData) {
  await requireAdminSession();
  const id = readRequiredString(formData, "id");
  const existing = await getHomepageHeroSlideById(id);

  if (!existing) {
    throw new Error("Homepage hero slide not found.");
  }

  await updateHomepageHeroSlide(id, {
    slot: existing.slot,
    title: existing.title,
    altText: existing.altText,
    imageUrl: null,
    imagePublicId: null,
    order: existing.order,
    active: existing.active
  });
  await deleteCloudinaryAsset(existing.imagePublicId);
  revalidateHomepageRoutes();
  redirect("/admin/homepage?status=deleted");
}

export async function updateHomepageMediaAction(id: string, formData: FormData) {
  await requireAdminSession();
  const existing = await getHomepageMediaById(id);
  if (!existing) {
    throw new Error("Homepage media slot not found.");
  }

  const { input, oldPublicIdToDelete } = await readHomepageMediaInput(formData, existing);
  await updateHomepageMedia(id, input);
  await deleteCloudinaryAsset(oldPublicIdToDelete);
  revalidateHomepageRoutes();
  redirect("/admin/homepage?status=updated");
}
