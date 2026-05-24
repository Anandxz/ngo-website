export const donorCategories = ["UN Agency", "Foreign Donors", "CSR Corporate Donors", "National Donors"] as const;

export type DonorCategory = (typeof donorCategories)[number];
