import type { BoardMember } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";

export interface BoardMemberFormInput {
  name: string;
  slug: string;
  designation: string;
  bio: string;
  imageUrl?: string;
  imagePublicId?: string;
  facebookUrl?: string;
  twitterUrl?: string;
  linkedinUrl?: string;
  order: number;
  active: boolean;
}

export { slugify };

export type PublicBoardMember = Pick<
  BoardMember,
  "id" | "name" | "designation" | "bio" | "imageUrl" | "facebookUrl" | "twitterUrl" | "linkedinUrl"
>;

export async function getActiveBoardMembers(): Promise<PublicBoardMember[]> {
  try {
    return await prisma.boardMember.findMany({
      where: { active: true },
      select: {
        id: true,
        name: true,
        designation: true,
        bio: true,
        imageUrl: true,
        facebookUrl: true,
        twitterUrl: true,
        linkedinUrl: true
      },
      orderBy: [{ order: "asc" }, { createdAt: "asc" }]
    });
  } catch {
    return [];
  }
}

export async function getAllBoardMembers(): Promise<BoardMember[]> {
  try {
    return await prisma.boardMember.findMany({
      orderBy: [{ order: "asc" }, { createdAt: "asc" }]
    });
  } catch {
    return [];
  }
}

export async function getBoardMemberById(id: string): Promise<BoardMember | null> {
  try {
    return await prisma.boardMember.findUnique({ where: { id } });
  } catch {
    return null;
  }
}

export async function createBoardMember(input: BoardMemberFormInput) {
  return prisma.boardMember.create({ data: input });
}

export async function updateBoardMember(id: string, input: BoardMemberFormInput) {
  return prisma.boardMember.update({
    where: { id },
    data: input
  });
}

export async function deleteBoardMember(id: string) {
  return prisma.boardMember.delete({ where: { id } });
}
