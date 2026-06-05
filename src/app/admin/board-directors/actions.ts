"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import {
  createBoardMember,
  deleteBoardMember,
  getBoardMemberById,
  slugify,
  updateBoardMember,
  type BoardMemberFormInput
} from "@/lib/boardMembers";
import { requireAdminSession } from "@/lib/adminAuth";
import { deleteCloudinaryAsset, getOptionalFile, uploadImageToCloudinary } from "@/lib/cloudinary";

function readRequiredString(formData: FormData, field: string) {
  const value = formData.get(field);

  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`${field} is required`);
  }

  return value.trim();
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

function readOptionalString(formData: FormData, field: string) {
  const value = formData.get(field);
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : undefined;
}

async function readBoardMemberInput(formData: FormData, existing?: { imageUrl: string | null; imagePublicId: string | null }): Promise<BoardMemberFormInput> {
  const name = readRequiredString(formData, "name");
  const slug = slugify(readRequiredString(formData, "slug"));
  const designation = readRequiredString(formData, "designation");
  const bio = readRequiredString(formData, "bio");
  const orderValue = Number(formData.get("order") ?? 0);

  if (!Number.isFinite(orderValue)) {
    throw new Error("order must be a number");
  }

  const uploadedImage = getOptionalFile(formData, "image")
    ? await uploadImageToCloudinary(getOptionalFile(formData, "image") as File, "idf/board-directors")
    : undefined;

  return {
    name,
    slug,
    designation,
    bio,
    imageUrl: uploadedImage?.secureUrl ?? existing?.imageUrl ?? undefined,
    imagePublicId: uploadedImage?.publicId ?? existing?.imagePublicId ?? undefined,
    facebookUrl: readOptionalUrl(formData, "facebookUrl"),
    twitterUrl: readOptionalUrl(formData, "twitterUrl"),
    linkedinUrl: readOptionalUrl(formData, "linkedinUrl"),
    order: orderValue,
    active: formData.get("active") === "on"
  };
}

function revalidateBoardMemberRoutes() {
  revalidatePath("/about/board-of-directors");
  revalidatePath("/admin/board-directors");
}

export async function createBoardMemberAction(formData: FormData) {
  await requireAdminSession();
  await createBoardMember(await readBoardMemberInput(formData));
  revalidateBoardMemberRoutes();
  redirect("/admin/board-directors?status=created");
}

export async function updateBoardMemberAction(id: string, formData: FormData) {
  await requireAdminSession();
  const existing = await getBoardMemberById(id);
  const hasNewImage = Boolean(getOptionalFile(formData, "image"));
  await updateBoardMember(id, await readBoardMemberInput(formData, existing ?? undefined));
  if (hasNewImage) {
    await deleteCloudinaryAsset(existing?.imagePublicId);
  }
  revalidateBoardMemberRoutes();
  redirect("/admin/board-directors?status=updated");
}

export async function deleteBoardMemberAction(formData: FormData) {
  await requireAdminSession();
  const id = readRequiredString(formData, "id");
  const existing = await getBoardMemberById(id);
  await deleteBoardMember(id);
  await deleteCloudinaryAsset(existing?.imagePublicId);
  revalidateBoardMemberRoutes();
  redirect("/admin/board-directors?status=deleted");
}
