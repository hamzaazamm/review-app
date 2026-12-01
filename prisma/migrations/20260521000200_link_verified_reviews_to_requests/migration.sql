ALTER TABLE "Review"
ADD COLUMN IF NOT EXISTS "isAuthenticated" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN IF NOT EXISTS "reviewRequestId" TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS "Review_reviewRequestId_key" ON "Review"("reviewRequestId");

UPDATE "Review"
SET "isAuthenticated" = true
WHERE "isVerifiedBuyer" = true AND "source" = 'request';
