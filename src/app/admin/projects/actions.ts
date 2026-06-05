"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdminSession } from "@/lib/adminAuth";
import { deleteCloudinaryAsset, getOptionalFile, uploadImageToCloudinary } from "@/lib/cloudinary";
import {
  createProject,
  deleteProject,
  getProjectById,
  projectStatuses,
  slugify,
  updateProject,
  type ProjectFormInput,
  type ProjectStatus
} from "@/lib/projects";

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

async function readProjectInput(
  formData: FormData,
  existing?: {
    bannerImageUrl: string | null;
    bannerImagePublicId: string | null;
    imageUrl: string | null;
    imagePublicId: string | null;
  }
): Promise<ProjectFormInput> {
  const orderValue = Number(formData.get("order") ?? 0);
  const status = readRequiredString(formData, "status");

  if (!Number.isFinite(orderValue)) {
    throw new Error("order must be a number");
  }

  if (!projectStatuses.includes(status as ProjectStatus)) {
    throw new Error("status is invalid");
  }

  const bannerFile = getOptionalFile(formData, "bannerImage");
  const uploadedBanner = bannerFile ? await uploadImageToCloudinary(bannerFile, "idf/projects/banners") : undefined;

  return {
    title: readRequiredString(formData, "title"),
    slug: slugify(readRequiredString(formData, "slug")),
    funder: readOptionalString(formData, "funder"),
    donor: readOptionalString(formData, "donor"),
    location: readOptionalString(formData, "location"),
    outreach: readOptionalString(formData, "outreach"),
    summary: readOptionalString(formData, "summary"),
    brief: readOptionalString(formData, "brief"),
    content: readOptionalString(formData, "content"),
    bannerImageUrl: uploadedBanner?.secureUrl ?? existing?.bannerImageUrl ?? undefined,
    bannerImagePublicId: uploadedBanner?.publicId ?? existing?.bannerImagePublicId ?? undefined,
    imageUrl: existing?.imageUrl ?? undefined,
    imagePublicId: existing?.imagePublicId ?? undefined,
    category: readOptionalString(formData, "category"),
    status: status as ProjectStatus,
    order: orderValue,
    active: formData.get("active") === "on"
  };
}

function revalidateProjectRoutes(slug?: string, oldSlug?: string | null) {
  revalidatePath("/projects");
  revalidatePath("/admin/projects");
  if (slug) {
    revalidatePath(`/projects/${slug}`);
  }
  if (oldSlug && oldSlug !== slug) {
    revalidatePath(`/projects/${oldSlug}`);
  }
}

export async function createProjectAction(formData: FormData) {
  await requireAdminSession();
  const input = await readProjectInput(formData);
  await createProject(input);
  revalidateProjectRoutes(input.slug);
  redirect("/admin/projects?status=created");
}

export async function updateProjectAction(id: string, formData: FormData) {
  await requireAdminSession();
  const existing = await getProjectById(id);
  const hasNewBannerImage = Boolean(getOptionalFile(formData, "bannerImage"));
  const input = await readProjectInput(formData, existing ?? undefined);
  await updateProject(id, input);
  if (hasNewBannerImage) {
    await deleteCloudinaryAsset(existing?.bannerImagePublicId);
  }
  revalidateProjectRoutes(input.slug, existing?.slug);
  redirect("/admin/projects?status=updated");
}

export async function deleteProjectAction(formData: FormData) {
  await requireAdminSession();
  const id = readRequiredString(formData, "id");
  const existing = await getProjectById(id);
  await deleteProject(id);
  await deleteCloudinaryAsset(existing?.bannerImagePublicId);
  await deleteCloudinaryAsset(existing?.imagePublicId);
  revalidateProjectRoutes(undefined, existing?.slug);
  redirect("/admin/projects?status=deleted");
}
