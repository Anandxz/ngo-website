import type { Donor } from "@prisma/client";

import { donorCategories } from "@/data/donorCategories";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";

export { donorCategories, slugify };

export interface DonorFormInput {
  name: string;
  slug: string;
  category: string;
  order: number;
  active: boolean;
}

export type PublicDonor = Pick<Donor, "id" | "name" | "category">;

export async function getActiveDonors(): Promise<PublicDonor[]> {
  try {
    return await prisma.donor.findMany({
      where: { active: true },
      select: {
        id: true,
        name: true,
        category: true
      },
      orderBy: [{ category: "asc" }, { order: "asc" }, { name: "asc" }]
    });
  } catch {
    return [];
  }
}

export async function getAllDonors(): Promise<Donor[]> {
  try {
    return await prisma.donor.findMany({
      orderBy: [{ category: "asc" }, { order: "asc" }, { name: "asc" }]
    });
  } catch {
    return [];
  }
}

export async function getDonorById(id: string): Promise<Donor | null> {
  try {
    return await prisma.donor.findUnique({ where: { id } });
  } catch {
    return null;
  }
}

export function groupDonorsByCategory(donors: PublicDonor[]) {
  return donorCategories.map((category) => ({
    category,
    donors: donors.filter((donor) => donor.category === category)
  }));
}

export async function createDonor(input: DonorFormInput) {
  return prisma.donor.create({ data: input });
}

export async function updateDonor(id: string, input: DonorFormInput) {
  return prisma.donor.update({
    where: { id },
    data: input
  });
}

export async function deleteDonor(id: string) {
  return prisma.donor.delete({ where: { id } });
}
