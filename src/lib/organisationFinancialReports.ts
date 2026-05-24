import type { OrganisationFinancialReport } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";

export { slugify };

export interface OrganisationFinancialReportFormInput {
  yearLabel: string;
  slug: string;
  receiptsPaymentsUrl?: string;
  receiptsPaymentsPublicId?: string;
  incomeExpenditureUrl?: string;
  incomeExpenditurePublicId?: string;
  balanceSheetUrl?: string;
  balanceSheetPublicId?: string;
  itReturnUrl?: string;
  itReturnPublicId?: string;
  order: number;
  active: boolean;
}

export type PublicOrganisationFinancialReport = Pick<
  OrganisationFinancialReport,
  "id" | "yearLabel" | "receiptsPaymentsUrl" | "incomeExpenditureUrl" | "balanceSheetUrl" | "itReturnUrl"
>;

export async function getActiveOrganisationFinancialReports(): Promise<PublicOrganisationFinancialReport[]> {
  try {
    return await prisma.organisationFinancialReport.findMany({
      where: { active: true },
      select: {
        id: true,
        yearLabel: true,
        receiptsPaymentsUrl: true,
        incomeExpenditureUrl: true,
        balanceSheetUrl: true,
        itReturnUrl: true
      },
      orderBy: [{ order: "asc" }, { yearLabel: "desc" }, { createdAt: "desc" }]
    });
  } catch {
    return [];
  }
}

export async function getAllOrganisationFinancialReports(): Promise<OrganisationFinancialReport[]> {
  try {
    return await prisma.organisationFinancialReport.findMany({
      orderBy: [{ order: "asc" }, { yearLabel: "desc" }, { createdAt: "desc" }]
    });
  } catch {
    return [];
  }
}

export async function getOrganisationFinancialReportById(id: string): Promise<OrganisationFinancialReport | null> {
  try {
    return await prisma.organisationFinancialReport.findUnique({ where: { id } });
  } catch {
    return null;
  }
}

export async function createOrganisationFinancialReport(input: OrganisationFinancialReportFormInput) {
  return prisma.organisationFinancialReport.create({ data: input });
}

export async function updateOrganisationFinancialReport(id: string, input: OrganisationFinancialReportFormInput) {
  return prisma.organisationFinancialReport.update({
    where: { id },
    data: input
  });
}

export async function deleteOrganisationFinancialReport(id: string) {
  return prisma.organisationFinancialReport.delete({ where: { id } });
}
