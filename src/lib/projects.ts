import type { Project as PrismaProject } from "@prisma/client";

import { projects as fallbackProjects, type Project } from "@/data/projects";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";

export { slugify };

export const projectStatuses = ["current", "completed"] as const;

export type ProjectStatus = (typeof projectStatuses)[number];

export interface ProjectFormInput {
  title: string;
  slug: string;
  funder?: string;
  donor?: string;
  location?: string;
  outreach?: string;
  summary?: string;
  brief?: string;
  content?: string;
  bannerImageUrl?: string;
  bannerImagePublicId?: string;
  imageUrl?: string;
  imagePublicId?: string;
  category?: string;
  status: ProjectStatus;
  order: number;
  active: boolean;
}

const projectSelect = {
  id: true,
  title: true,
  slug: true,
  funder: true,
  donor: true,
  location: true,
  outreach: true,
  summary: true,
  brief: true,
  content: true,
  bannerImageUrl: true,
  bannerImagePublicId: true,
  imageUrl: true,
  imagePublicId: true,
  category: true,
  status: true,
  order: true,
  active: true,
  createdAt: true,
  updatedAt: true
} satisfies Record<keyof PrismaProject, true>;

function normalizeStatus(status: string): ProjectStatus {
  return status === "completed" ? "completed" : "current";
}

function toPublicProject(project: Pick<PrismaProject, keyof typeof projectSelect>): Project {
  return {
    id: project.id,
    title: project.title,
    slug: project.slug,
    funder: project.funder ?? undefined,
    donor: project.donor ?? undefined,
    location: project.location ?? undefined,
    outreach: project.outreach ?? undefined,
    summary: project.summary ?? undefined,
    brief: project.brief ?? undefined,
    content: project.content ?? undefined,
    bannerImage: project.bannerImageUrl ?? project.imageUrl ?? undefined,
    imageUrl: project.imageUrl ?? undefined,
    imagePublicId: project.imagePublicId ?? undefined,
    category: project.category ?? undefined,
    status: normalizeStatus(project.status),
    order: project.order,
    active: project.active,
    createdAt: project.createdAt.toISOString(),
    updatedAt: project.updatedAt.toISOString()
  };
}

function sortFallbackProjects() {
  return [...fallbackProjects].filter((project) => project.active).sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

export async function getActiveProjects(): Promise<Project[]> {
  try {
    const dbProjects = await prisma.project.findMany({
      where: { active: true },
      select: projectSelect,
      orderBy: [{ status: "asc" }, { order: "asc" }, { title: "asc" }]
    });

    if (dbProjects.length > 0) {
      return dbProjects.map(toPublicProject);
    }
  } catch {
    return sortFallbackProjects();
  }

  return sortFallbackProjects();
}

export async function getActiveProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const project = await prisma.project.findFirst({
      where: { slug, active: true },
      select: projectSelect
    });

    if (project) {
      return toPublicProject(project);
    }

    const projectCount = await prisma.project.count();
    if (projectCount > 0) {
      return null;
    }
  } catch {
    return fallbackProjects.find((fallbackProject) => fallbackProject.active && fallbackProject.slug === slug) ?? null;
  }

  return fallbackProjects.find((fallbackProject) => fallbackProject.active && fallbackProject.slug === slug) ?? null;
}

export async function getAllProjects(): Promise<PrismaProject[]> {
  try {
    return await prisma.project.findMany({
      orderBy: [{ status: "asc" }, { order: "asc" }, { title: "asc" }]
    });
  } catch {
    return [];
  }
}

export async function getProjectById(id: string): Promise<PrismaProject | null> {
  try {
    return await prisma.project.findUnique({ where: { id } });
  } catch {
    return null;
  }
}

export async function createProject(input: ProjectFormInput) {
  return prisma.project.create({ data: input });
}

export async function updateProject(id: string, input: ProjectFormInput) {
  return prisma.project.update({
    where: { id },
    data: input
  });
}

export async function deleteProject(id: string) {
  return prisma.project.delete({ where: { id } });
}
