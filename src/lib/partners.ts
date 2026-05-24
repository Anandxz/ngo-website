import type { Partner } from "@prisma/client";

import { partnerCategories } from "@/data/partnerCategories";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";

export { partnerCategories };

export interface PartnerFormInput {
  name: string;
  slug: string;
  category: string;
  logoUrl?: string;
  logoPublicId?: string;
  websiteUrl?: string;
  order: number;
  active: boolean;
}

export { slugify };

export type PublicPartner = Pick<Partner, "id" | "name" | "category" | "logoUrl" | "websiteUrl">;

export async function getActivePartners(): Promise<PublicPartner[]> {
  try {
    return await prisma.partner.findMany({
      where: { active: true },
      select: {
        id: true,
        name: true,
        category: true,
        logoUrl: true,
        websiteUrl: true
      },
      orderBy: [{ category: "asc" }, { order: "asc" }, { name: "asc" }]
    });
  } catch {
    return [];
  }
}

export async function getAllPartners(): Promise<Partner[]> {
  try {
    return await prisma.partner.findMany({
      orderBy: [{ category: "asc" }, { order: "asc" }, { name: "asc" }]
    });
  } catch {
    return [];
  }
}

export async function getPartnerById(id: string): Promise<Partner | null> {
  try {
    return await prisma.partner.findUnique({ where: { id } });
  } catch {
    return null;
  }
}

export function groupPartnersByCategory(partners: PublicPartner[]) {
  return partnerCategories.map((category) => ({
    category,
    partners: partners.filter((partner) => partner.category === category)
  }));
}

export async function createPartner(input: PartnerFormInput) {
  return prisma.partner.create({ data: input });
}

export async function updatePartner(id: string, input: PartnerFormInput) {
  return prisma.partner.update({
    where: { id },
    data: input
  });
}

export async function deletePartner(id: string) {
  return prisma.partner.delete({ where: { id } });
}
