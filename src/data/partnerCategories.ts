export const partnerCategories = ["CSR", "UN Agencies", "Foreign & Bilateral Agencies"] as const;

export type PartnerCategory = (typeof partnerCategories)[number];
