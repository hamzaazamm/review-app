-- Extend Shop with production email workflow settings
ALTER TABLE "Shop"
ADD COLUMN IF NOT EXISTS "smtpEncryption" TEXT NOT NULL DEFAULT 'STARTTLS',
ADD COLUMN IF NOT EXISTS "smtpVerifiedAt" TIMESTAMP(3),
ADD COLUMN IF NOT EXISTS "smtpLastError" TEXT,
ADD COLUMN IF NOT EXISTS "emailSchedulingEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN IF NOT EXISTS "emailTrigger" TEXT NOT NULL DEFAULT 'fulfilled',
ADD COLUMN IF NOT EXISTS "emailRequestScope" TEXT NOT NULL DEFAULT 'order',
ADD COLUMN IF NOT EXISTS "emailMaxProductsPerOrder" INTEGER NOT NULL DEFAULT 5,
ADD COLUMN IF NOT EXISTS "emailSkipReviewedProducts" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN IF NOT EXISTS "emailLogoUrl" TEXT,
ADD COLUMN IF NOT EXISTS "emailPrimaryColor" TEXT NOT NULL DEFAULT '#000000',
ADD COLUMN IF NOT EXISTS "emailCtaText" TEXT NOT NULL DEFAULT 'Write a Review';

-- Extend queue rows with grouped request tracking and retry metadata
ALTER TABLE "EmailQueue"
ADD COLUMN IF NOT EXISTS "requestIds" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN IF NOT EXISTS "nextRetryAt" TIMESTAMP(3),
ADD COLUMN IF NOT EXISTS "maxAttempts" INTEGER NOT NULL DEFAULT 3;

-- Backfill nullable legacy productIds arrays to match Prisma's non-null list shape
UPDATE "EmailQueue" SET "productIds" = ARRAY[]::TEXT[] WHERE "productIds" IS NULL;
ALTER TABLE "EmailQueue" ALTER COLUMN "productIds" SET DEFAULT ARRAY[]::TEXT[];
ALTER TABLE "EmailQueue" ALTER COLUMN "productIds" SET NOT NULL;
ALTER TABLE "EmailQueue" ALTER COLUMN "requestIds" SET NOT NULL;

CREATE INDEX IF NOT EXISTS "EmailQueue_shopDomain_orderId_idx" ON "EmailQueue"("shopDomain", "orderId");

-- Per-product secure review request tokens and history
CREATE TABLE IF NOT EXISTS "ReviewRequest" (
    "id" TEXT NOT NULL,
    "shopDomain" TEXT NOT NULL,
    "emailQueueId" TEXT,
    "orderId" TEXT NOT NULL,
    "orderName" TEXT,
    "customerEmail" TEXT NOT NULL,
    "customerName" TEXT,
    "productId" TEXT NOT NULL,
    "productTitle" TEXT,
    "productHandle" TEXT,
    "tokenHash" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "clickedAt" TIMESTAMP(3),
    "reviewedAt" TIMESTAMP(3),
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "failureReason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ReviewRequest_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "ReviewRequest_tokenHash_key" ON "ReviewRequest"("tokenHash");
CREATE INDEX IF NOT EXISTS "ReviewRequest_shopDomain_idx" ON "ReviewRequest"("shopDomain");
CREATE INDEX IF NOT EXISTS "ReviewRequest_tokenHash_idx" ON "ReviewRequest"("tokenHash");
CREATE INDEX IF NOT EXISTS "ReviewRequest_shopDomain_orderId_idx" ON "ReviewRequest"("shopDomain", "orderId");
CREATE INDEX IF NOT EXISTS "ReviewRequest_shopDomain_status_idx" ON "ReviewRequest"("shopDomain", "status");
CREATE INDEX IF NOT EXISTS "ReviewRequest_shopDomain_customerEmail_idx" ON "ReviewRequest"("shopDomain", "customerEmail");

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'ReviewRequest_shopDomain_fkey'
    ) THEN
        ALTER TABLE "ReviewRequest"
        ADD CONSTRAINT "ReviewRequest_shopDomain_fkey"
        FOREIGN KEY ("shopDomain") REFERENCES "Shop"("shopDomain")
        ON DELETE RESTRICT ON UPDATE CASCADE;
    END IF;
END $$;
