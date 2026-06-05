import type { AnnualReport } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";

export { slugify };

export interface AnnualReportFormInput {
  title: string;
  slug: string;
  yearLabel: string;
  pdfUrl: string;
  pdfPublicId?: string | null;
  coverImageUrl?: string;
  coverImagePublicId?: string;
  order: number;
  active: boolean;
}

export type PublicAnnualReport = Pick<AnnualReport, "id" | "title" | "yearLabel" | "pdfUrl" | "coverImageUrl">;

export async function getActiveAnnualReports(): Promise<PublicAnnualReport[]> {
  try {
    return await prisma.annualReport.findMany({
      where: { active: true },
      select: {
        id: true,
        title: true,
        yearLabel: true,
        pdfUrl: true,
        coverImageUrl: true
      },
      orderBy: [{ order: "asc" }, { yearLabel: "desc" }, { createdAt: "desc" }]
    });
  } catch {
    return [];
  }
}

export async function getAllAnnualReports(): Promise<AnnualReport[]> {
  try {
    return await prisma.annualReport.findMany({
      orderBy: [{ order: "asc" }, { yearLabel: "desc" }, { createdAt: "desc" }]
    });
  } catch {
    return [];
  }
}

export async function getAnnualReportById(id: string): Promise<AnnualReport | null> {
  try {
    return await prisma.annualReport.findUnique({ where: { id } });
  } catch {
    return null;
  }
}

export async function createAnnualReport(input: AnnualReportFormInput) {
  return prisma.annualReport.create({ data: input });
}

export async function updateAnnualReport(id: string, input: AnnualReportFormInput) {
  return prisma.annualReport.update({
    where: { id },
    data: input
  });
}

export async function deleteAnnualReport(id: string) {
  return prisma.annualReport.delete({ where: { id } });
}
