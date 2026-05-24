import type { NewsClip } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";

export { slugify };

export interface NewsClipFormInput {
  title?: string;
  slug: string;
  imageUrl: string;
  imagePublicId?: string;
  caption?: string;
  newspaperName?: string;
  publishedDate?: Date;
  order: number;
  active: boolean;
}

export type PublicNewsClip = Pick<NewsClip, "id" | "title" | "imageUrl" | "caption">;

export async function getActiveNewsClips(): Promise<PublicNewsClip[]> {
  try {
    return await prisma.newsClip.findMany({
      where: { active: true },
      select: {
        id: true,
        title: true,
        imageUrl: true,
        caption: true
      },
      orderBy: [{ order: "asc" }, { publishedDate: "desc" }, { createdAt: "desc" }]
    });
  } catch {
    return [];
  }
}

export async function getAllNewsClips(): Promise<NewsClip[]> {
  try {
    return await prisma.newsClip.findMany({
      orderBy: [{ order: "asc" }, { publishedDate: "desc" }, { createdAt: "desc" }]
    });
  } catch {
    return [];
  }
}

export async function getNewsClipById(id: string): Promise<NewsClip | null> {
  try {
    return await prisma.newsClip.findUnique({ where: { id } });
  } catch {
    return null;
  }
}

export async function createNewsClip(input: NewsClipFormInput) {
  return prisma.newsClip.create({ data: input });
}

export async function updateNewsClip(id: string, input: NewsClipFormInput) {
  return prisma.newsClip.update({
    where: { id },
    data: input
  });
}

export async function deleteNewsClip(id: string) {
  return prisma.newsClip.delete({ where: { id } });
}
