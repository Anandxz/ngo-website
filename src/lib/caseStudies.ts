import type { CaseStudy } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";

export { slugify };

export interface CaseStudyFormInput {
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  featuredImageUrl?: string;
  featuredImagePublicId?: string;
  bannerImageUrl?: string;
  bannerImagePublicId?: string;
  category?: string;
  personName?: string;
  location?: string;
  order: number;
  active: boolean;
}

export type PublicCaseStudyCard = Pick<CaseStudy, "id" | "title" | "slug" | "featuredImageUrl">;
export type PublicCaseStudyDetail = Pick<CaseStudy, "id" | "title" | "slug" | "content" | "featuredImageUrl" | "bannerImageUrl">;

export async function getActiveCaseStudies(): Promise<PublicCaseStudyCard[]> {
  try {
    return await prisma.caseStudy.findMany({
      where: { active: true },
      select: {
        id: true,
        title: true,
        slug: true,
        featuredImageUrl: true
      },
      orderBy: [{ order: "asc" }, { createdAt: "asc" }]
    });
  } catch {
    return [];
  }
}

export async function getAllCaseStudies(): Promise<CaseStudy[]> {
  try {
    return await prisma.caseStudy.findMany({
      orderBy: [{ order: "asc" }, { createdAt: "asc" }]
    });
  } catch {
    return [];
  }
}

export async function getCaseStudyById(id: string): Promise<CaseStudy | null> {
  try {
    return await prisma.caseStudy.findUnique({ where: { id } });
  } catch {
    return null;
  }
}

export async function getActiveCaseStudyBySlug(slug: string): Promise<PublicCaseStudyDetail | null> {
  try {
    return await prisma.caseStudy.findFirst({
      where: {
        slug,
        active: true
      },
      select: {
        id: true,
        title: true,
        slug: true,
        content: true,
        featuredImageUrl: true,
        bannerImageUrl: true
      }
    });
  } catch {
    return null;
  }
}

export async function createCaseStudy(input: CaseStudyFormInput) {
  return prisma.caseStudy.create({ data: input });
}

export async function updateCaseStudy(id: string, input: CaseStudyFormInput) {
  return prisma.caseStudy.update({
    where: { id },
    data: input
  });
}

export async function deleteCaseStudy(id: string) {
  return prisma.caseStudy.delete({ where: { id } });
}
