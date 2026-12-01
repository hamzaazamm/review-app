-- Make planName nullable and remove "free" default
-- Existing rows with planName = 'free' are set to NULL (no active plan)
ALTER TABLE "Shop" ALTER COLUMN "planName" DROP DEFAULT;
ALTER TABLE "Shop" ALTER COLUMN "planName" DROP NOT NULL;
UPDATE "Shop" SET "planName" = NULL WHERE "planName" = 'free' OR "planName" = '';
