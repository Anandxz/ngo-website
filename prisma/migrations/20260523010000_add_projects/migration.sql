CREATE TABLE "Project" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "funder" TEXT,
    "donor" TEXT,
    "location" TEXT,
    "outreach" TEXT,
    "summary" TEXT,
    "brief" TEXT,
    "content" TEXT,
    "bannerImageUrl" TEXT,
    "bannerImagePublicId" TEXT,
    "imageUrl" TEXT,
    "imagePublicId" TEXT,
    "category" TEXT,
    "status" TEXT NOT NULL DEFAULT 'current',
    "order" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Project_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Project_slug_key" ON "Project"("slug");
