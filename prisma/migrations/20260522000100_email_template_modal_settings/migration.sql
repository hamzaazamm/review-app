ALTER TABLE "EmailTemplate"
ADD COLUMN "templateName" TEXT,
ADD COLUMN "reviewType" TEXT NOT NULL DEFAULT 'product',
ADD COLUMN "reviewTrigger" TEXT NOT NULL DEFAULT 'stars',
ADD COLUMN "showStarsHelpText" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN "isFavorite" BOOLEAN NOT NULL DEFAULT false;
