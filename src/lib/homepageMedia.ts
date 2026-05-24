import type { HomepageHeroSlide, HomepageMedia } from "@prisma/client";

import { heroSlides as fallbackHeroSlides, type HeroSlide } from "@/data/heroSlides";
import { prisma } from "@/lib/prisma";

export const homepageHeroSlots = fallbackHeroSlides.map((slide, index) => ({
  slot: `hero-slide-${index + 1}`,
  fallbackSlide: slide,
  order: index
}));

export const homepageMediaSlots = [
  { slot: "thematic-background", label: "Thematic Focus Background", fallbackUrl: "/images/thematic-bg.jpg", altText: "Community meeting background" },
  { slot: "vision-icon", label: "Vision Icon", fallbackUrl: "/images/vision-icon.png", altText: "Vision icon" },
  { slot: "mission-icon", label: "Mission Icon", fallbackUrl: "/images/mission-icon.png", altText: "Mission icon" },
  { slot: "values-icon", label: "Values Icon", fallbackUrl: "/images/values-icon.png", altText: "Values icon" },
  { slot: "funding-sources-chart", label: "Funding Sources Chart", fallbackUrl: "/images/funding-sources-chart.png", altText: "IDF funding sources pie chart" },
  { slot: "program-spectrum-chart", label: "Program Spectrum Chart", fallbackUrl: "/images/program-spectrum-chart.png", altText: "IDF program spectrum and financial outlay line chart" },
  { slot: "our-reach-background", label: "Our Reach Background", fallbackUrl: "/images/cloud-bg.jpg", altText: "Light cloudy sky background" },
  { slot: "bihar-map", label: "Bihar Map", fallbackUrl: "/images/bihar-map.png", altText: "Bihar district reach map" },
  { slot: "jharkhand-map", label: "Jharkhand Map", fallbackUrl: "/images/jharkhand-map.png", altText: "Jharkhand district reach map" },
  { slot: "accreditation-guidestar", label: "GuideStar Accreditation Logo", fallbackUrl: "/images/accreditation-guidestar.png", altText: "GuideStar India accreditation logo" },
  { slot: "accreditation-credibility", label: "Credibility Alliance Logo", fallbackUrl: "/images/accreditation-credibility.png", altText: "Credibility Alliance accreditation logo" },
  { slot: "accreditation-darpan", label: "NGO Darpan Logo", fallbackUrl: "/images/accreditation-darpan.png", altText: "NGO Darpan accreditation logo" }
] as const;

export type HomepageMediaSlot = (typeof homepageMediaSlots)[number]["slot"];
export type HomepageHeroSlot = (typeof homepageHeroSlots)[number]["slot"];

export interface HomepageHeroSlideInput {
  slot?: string;
  title: string;
  altText: string;
  imageUrl?: string | null;
  imagePublicId?: string | null;
  order: number;
  active: boolean;
}

export interface HomepageMediaInput {
  imageUrl?: string | null;
  imagePublicId?: string | null;
  altText?: string | null;
  active: boolean;
}

export type HomepageMediaMap = Record<HomepageMediaSlot, string | undefined>;

type PublicHomepageHeroSlideRecord = Pick<
  HomepageHeroSlide,
  "id" | "slot" | "title" | "altText" | "imageUrl" | "order" | "active"
>;

export interface HomepageHeroSlideWithFallback {
  record: PublicHomepageHeroSlideRecord;
  fallbackSlide: HeroSlide;
  imageSrc: string;
}

export async function ensureHomepageHeroSlots(): Promise<HomepageHeroSlide[]> {
  await Promise.all(
    homepageHeroSlots.map((slotConfig) =>
      prisma.homepageHeroSlide.upsert({
        where: { slot: slotConfig.slot },
        update: { order: slotConfig.order },
        create: {
          slot: slotConfig.slot,
          title: slotConfig.fallbackSlide.title,
          altText: slotConfig.fallbackSlide.imageAlt,
          order: slotConfig.order,
          active: true
        }
      })
    )
  );

  return getAllHomepageHeroSlides();
}

function mergeHeroSlidesWithFallback(records: PublicHomepageHeroSlideRecord[]): HomepageHeroSlideWithFallback[] {
  const recordBySlot = new Map(records.map((record) => [record.slot, record]));

  return homepageHeroSlots
    .map((slotConfig) => {
      const record = recordBySlot.get(slotConfig.slot);

      if (!record || !record.active) {
        return undefined;
      }

      return {
        record,
        fallbackSlide: slotConfig.fallbackSlide,
        imageSrc: record.imageUrl ?? slotConfig.fallbackSlide.imageSrc
      };
    })
    .filter((slide): slide is HomepageHeroSlideWithFallback => Boolean(slide));
}

export async function getActiveHomepageHeroSlides(): Promise<HomepageHeroSlideWithFallback[]> {
  try {
    const records = await prisma.homepageHeroSlide.findMany({
      where: {
        slot: {
          in: homepageHeroSlots.map((slot) => slot.slot)
        }
      },
      select: {
        id: true,
        slot: true,
        title: true,
        altText: true,
        imageUrl: true,
        order: true,
        active: true
      },
      orderBy: [{ order: "asc" }, { createdAt: "asc" }]
    });

    return mergeHeroSlidesWithFallback(records);
  } catch {
    return [];
  }
}

export async function getAllHomepageHeroSlides(): Promise<HomepageHeroSlide[]> {
  try {
    return await prisma.homepageHeroSlide.findMany({
      where: {
        slot: {
          in: homepageHeroSlots.map((slot) => slot.slot)
        }
      },
      orderBy: [{ order: "asc" }, { createdAt: "asc" }]
    });
  } catch {
    return [];
  }
}

export async function getHomepageHeroSlideById(id: string): Promise<HomepageHeroSlide | null> {
  try {
    return await prisma.homepageHeroSlide.findUnique({ where: { id } });
  } catch {
    return null;
  }
}

export async function createHomepageHeroSlide(input: HomepageHeroSlideInput) {
  return prisma.homepageHeroSlide.create({ data: input });
}

export async function updateHomepageHeroSlide(id: string, input: HomepageHeroSlideInput) {
  return prisma.homepageHeroSlide.update({ where: { id }, data: input });
}

export async function deleteHomepageHeroSlide(id: string) {
  return prisma.homepageHeroSlide.delete({ where: { id } });
}

export async function ensureHomepageMediaSlots(): Promise<HomepageMedia[]> {
  await Promise.all(
    homepageMediaSlots.map((slot) =>
      prisma.homepageMedia.upsert({
        where: { slot: slot.slot },
        update: { label: slot.label },
        create: {
          slot: slot.slot,
          label: slot.label,
          altText: slot.altText,
          active: true
        }
      })
    )
  );

  return getAllHomepageMedia();
}

export async function getAllHomepageMedia(): Promise<HomepageMedia[]> {
  try {
    return await prisma.homepageMedia.findMany({
      orderBy: [{ slot: "asc" }]
    });
  } catch {
    return [];
  }
}

export async function getHomepageMediaById(id: string): Promise<HomepageMedia | null> {
  try {
    return await prisma.homepageMedia.findUnique({ where: { id } });
  } catch {
    return null;
  }
}

export async function getActiveHomepageMediaMap(): Promise<HomepageMediaMap> {
  const mediaMap = Object.fromEntries(homepageMediaSlots.map((slot) => [slot.slot, undefined])) as HomepageMediaMap;

  try {
    const records = await prisma.homepageMedia.findMany({
      where: { active: true },
      select: {
        slot: true,
        imageUrl: true
      }
    });

    for (const record of records) {
      if (record.slot in mediaMap) {
        mediaMap[record.slot as HomepageMediaSlot] = record.imageUrl ?? undefined;
      }
    }
  } catch {
    return mediaMap;
  }

  return mediaMap;
}

export async function updateHomepageMedia(id: string, input: HomepageMediaInput) {
  return prisma.homepageMedia.update({
    where: { id },
    data: input
  });
}

export function getHomepageMediaFallback(slot: HomepageMediaSlot) {
  return homepageMediaSlots.find((item) => item.slot === slot)?.fallbackUrl;
}
