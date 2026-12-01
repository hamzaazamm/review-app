-- AlterTable
ALTER TABLE "ReviewRequest" ADD COLUMN     "resendCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "reviewId" TEXT,
ADD COLUMN     "viewedAt" TIMESTAMP(3);
