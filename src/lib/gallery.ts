import type { GalleryImage, GalleryTopic } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";

export { slugify };

export type GalleryTopicWithImages = GalleryTopic & {
  images: GalleryImage[];
};

export type PublicGalleryTopicWithImages = Pick<GalleryTopic, "id" | "title" | "slug"> & {
  images: Pick<GalleryImage, "id" | "imageUrl" | "altText" | "caption" | "order">[];
};

export interface GalleryTopicFormInput {
  title: string;
  slug: string;
  order: number;
  active: boolean;
}

export interface GalleryImageFormInput {
  topicId: string;
  imageUrl: string;
  imagePublicId?: string;
  altText?: string;
  caption?: string;
  order: number;
  active: boolean;
}

export async function getActiveGalleryTopicsWithImages(): Promise<PublicGalleryTopicWithImages[]> {
  try {
    const topics = await prisma.galleryTopic.findMany({
      where: { active: true },
      select: {
        id: true,
        title: true,
        slug: true,
        images: {
          where: { active: true },
          select: {
            id: true,
            imageUrl: true,
            altText: true,
            caption: true,
            order: true
          },
          orderBy: [{ order: "asc" }, { createdAt: "asc" }]
        }
      },
      orderBy: [{ order: "asc" }, { title: "asc" }]
    });

    return topics.filter((topic) => topic.images.length > 0);
  } catch {
    return [];
  }
}

export async function getAllGalleryTopics(): Promise<GalleryTopicWithImages[]> {
  try {
    return await prisma.galleryTopic.findMany({
      include: {
        images: {
          orderBy: [{ order: "asc" }, { createdAt: "asc" }]
        }
      },
      orderBy: [{ order: "asc" }, { title: "asc" }]
    });
  } catch {
    return [];
  }
}

export async function getGalleryTopicById(id: string): Promise<GalleryTopicWithImages | null> {
  try {
    return await prisma.galleryTopic.findUnique({
      where: { id },
      include: {
        images: {
          orderBy: [{ order: "asc" }, { createdAt: "asc" }]
        }
      }
    });
  } catch {
    return null;
  }
}

export async function getGalleryImageById(id: string): Promise<GalleryImage | null> {
  try {
    return await prisma.galleryImage.findUnique({ where: { id } });
  } catch {
    return null;
  }
}

export async function createGalleryTopic(input: GalleryTopicFormInput) {
  return prisma.galleryTopic.create({ data: input });
}

export async function updateGalleryTopic(id: string, input: GalleryTopicFormInput) {
  return prisma.galleryTopic.update({
    where: { id },
    data: input
  });
}

export async function deleteGalleryTopic(id: string) {
  return prisma.galleryTopic.delete({ where: { id } });
}

export async function createGalleryImage(input: GalleryImageFormInput) {
  return prisma.galleryImage.create({ data: input });
}

export async function updateGalleryImage(id: string, input: GalleryImageFormInput) {
  return prisma.galleryImage.update({
    where: { id },
    data: input
  });
}

export async function deleteGalleryImage(id: string) {
  return prisma.galleryImage.delete({ where: { id } });
}
