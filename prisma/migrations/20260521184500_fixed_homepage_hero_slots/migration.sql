-- Preserve any legacy dynamic hero rows by assigning unique legacy slots.
ALTER TABLE "HomepageHeroSlide" ADD COLUMN "slot" TEXT;

UPDATE "HomepageHeroSlide"
SET "slot" = 'legacy-' || "id"
WHERE "slot" IS NULL;

ALTER TABLE "HomepageHeroSlide" ALTER COLUMN "slot" SET NOT NULL;
ALTER TABLE "HomepageHeroSlide" ALTER COLUMN "imageUrl" DROP NOT NULL;

CREATE UNIQUE INDEX "HomepageHeroSlide_slot_key" ON "HomepageHeroSlide"("slot");
