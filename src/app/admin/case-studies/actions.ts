"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createCaseStudy, deleteCaseStudy, getCaseStudyById, slugify, updateCaseStudy, type CaseStudyFormInput } from "@/lib/caseStudies";
import { requireAdminSession } from "@/lib/adminAuth";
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
  if (typeof value !== "string") {
    return undefined;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

async function readCaseStudyInput(
  formData: FormData,
  existing?: {
    featuredImageUrl: string | null;
    featuredImagePublicId: string | null;
    bannerImageUrl: string | null;
    bannerImagePublicId: string | null;
  }
): Promise<CaseStudyFormInput> {
  const orderValue = Number(formData.get("order") ?? 0);

  if (!Number.isFinite(orderValue)) {
    throw new Error("order must be a number");
  }

  const featuredImageFile = getOptionalFile(formData, "featuredImage");
  const bannerImageFile = getOptionalFile(formData, "bannerImage");
  const uploadedFeaturedImage = featuredImageFile ? await uploadImageToCloudinary(featuredImageFile, "idf/case-studies/featured") : undefined;
  const uploadedBannerImage = bannerImageFile ? await uploadImageToCloudinary(bannerImageFile, "idf/case-studies/banners") : undefined;

  return {
    title: readRequiredString(formData, "title"),
    slug: slugify(readRequiredString(formData, "slug")),
    excerpt: readOptionalString(formData, "excerpt"),
    content: readRequiredString(formData, "content"),
    featuredImageUrl: uploadedFeaturedImage?.secureUrl ?? existing?.featuredImageUrl ?? undefined,
    featuredImagePublicId: uploadedFeaturedImage?.publicId ?? existing?.featuredImagePublicId ?? undefined,
    bannerImageUrl: uploadedBannerImage?.secureUrl ?? existing?.bannerImageUrl ?? undefined,
    bannerImagePublicId: uploadedBannerImage?.publicId ?? existing?.bannerImagePublicId ?? undefined,
    category: readOptionalString(formData, "category"),
    personName: readOptionalString(formData, "personName"),
    location: readOptionalString(formData, "location"),
    order: orderValue,
    active: formData.get("active") === "on"
  };
}

function revalidateCaseStudyRoutes(slug?: string) {
  revalidatePath("/publications/case-studies");
  revalidatePath("/admin/case-studies");
  if (slug) {
    revalidatePath(`/publications/case-studies/${slug}`);
  }
}

export async function createCaseStudyAction(formData: FormData) {
  await requireAdminSession();
  const input = await readCaseStudyInput(formData);
  await createCaseStudy(input);
  revalidateCaseStudyRoutes(input.slug);
  redirect("/admin/case-studies?status=created");
}

export async function updateCaseStudyAction(id: string, formData: FormData) {
  await requireAdminSession();
  const existing = await getCaseStudyById(id);
  const hasNewFeaturedImage = Boolean(getOptionalFile(formData, "featuredImage"));
  const hasNewBannerImage = Boolean(getOptionalFile(formData, "bannerImage"));
  const input = await readCaseStudyInput(formData, existing ?? undefined);
  await updateCaseStudy(id, input);
  if (hasNewFeaturedImage) {
    await deleteCloudinaryAsset(existing?.featuredImagePublicId);
  }
  if (hasNewBannerImage) {
    await deleteCloudinaryAsset(existing?.bannerImagePublicId);
  }
  revalidateCaseStudyRoutes(input.slug);
  redirect("/admin/case-studies?status=updated");
}

export async function deleteCaseStudyAction(formData: FormData) {
  await requireAdminSession();
  const id = readRequiredString(formData, "id");
  const existing = await getCaseStudyById(id);
  await deleteCaseStudy(id);
  await deleteCloudinaryAsset(existing?.featuredImagePublicId);
  await deleteCloudinaryAsset(existing?.bannerImagePublicId);
  revalidateCaseStudyRoutes();
  redirect("/admin/case-studies?status=deleted");
}
