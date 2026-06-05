"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { donorCategories } from "@/data/donorCategories";
import { requireAdminSession } from "@/lib/adminAuth";
import { createDonor, deleteDonor, slugify, updateDonor, type DonorFormInput } from "@/lib/donors";

function readRequiredString(formData: FormData, field: string) {
  const value = formData.get(field);
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`${field} is required`);
  }
  return value.trim();
}

function readDonorInput(formData: FormData): DonorFormInput {
  const category = readRequiredString(formData, "category");
  const orderValue = Number(formData.get("order") ?? 0);

  if (!donorCategories.includes(category as (typeof donorCategories)[number])) {
    throw new Error("category is invalid");
  }

  if (!Number.isFinite(orderValue)) {
    throw new Error("order must be a number");
  }

  return {
    name: readRequiredString(formData, "name"),
    slug: slugify(readRequiredString(formData, "slug")),
    category,
    order: orderValue,
    active: formData.get("active") === "on"
  };
}

function revalidateDonorRoutes() {
  revalidatePath("/stakeholders/donors");
  revalidatePath("/admin/donors");
}

export async function createDonorAction(formData: FormData) {
  await requireAdminSession();
  await createDonor(readDonorInput(formData));
  revalidateDonorRoutes();
  redirect("/admin/donors?status=created");
}

export async function updateDonorAction(id: string, formData: FormData) {
  await requireAdminSession();
  await updateDonor(id, readDonorInput(formData));
  revalidateDonorRoutes();
  redirect("/admin/donors?status=updated");
}

export async function deleteDonorAction(formData: FormData) {
  await requireAdminSession();
  const id = readRequiredString(formData, "id");
  await deleteDonor(id);
  revalidateDonorRoutes();
  redirect("/admin/donors?status=deleted");
}
