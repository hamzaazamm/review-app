-- AlterTable
ALTER TABLE "ProductSettings" ADD COLUMN     "couponsEnabled" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "requestsEnabled" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "Review" ADD COLUMN     "helpfulCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "importedFrom" TEXT,
ADD COLUMN     "isVerifiedBuyer" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "mediaUrls" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "orderId" TEXT,
ADD COLUMN     "privateNote" TEXT,
ADD COLUMN     "publicReply" TEXT,
ADD COLUMN     "source" TEXT NOT NULL DEFAULT 'organic';

-- AlterTable
ALTER TABLE "Shop" ADD COLUMN     "billingId" TEXT,
ADD COLUMN     "couponDiscount" INTEGER NOT NULL DEFAULT 10,
ADD COLUMN     "couponEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "couponMinOrder" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "couponPrefix" TEXT,
ADD COLUMN     "couponTiming" TEXT NOT NULL DEFAULT 'on_approve',
ADD COLUMN     "emailDelayDays" INTEGER NOT NULL DEFAULT 14,
ADD COLUMN     "emailReminderDays" INTEGER NOT NULL DEFAULT 14,
ADD COLUMN     "emailReminderEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "minRatingToPublish" INTEGER NOT NULL DEFAULT 1,
ADD COLUMN     "moderationMode" TEXT NOT NULL DEFAULT 'auto_publish',
ADD COLUMN     "planName" TEXT NOT NULL DEFAULT 'free',
ADD COLUMN     "reviewsEnabled" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "shopName" TEXT,
ADD COLUMN     "smtpFromEmail" TEXT,
ADD COLUMN     "smtpFromName" TEXT,
ADD COLUMN     "smtpHost" TEXT,
ADD COLUMN     "smtpPass" TEXT,
ADD COLUMN     "smtpPort" INTEGER,
ADD COLUMN     "smtpUser" TEXT,
ADD COLUMN     "trialEndsAt" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "EmailQueue" (
    "id" TEXT NOT NULL,
    "shopDomain" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "toEmail" TEXT NOT NULL,
    "toName" TEXT,
    "orderId" TEXT,
    "orderName" TEXT,
    "reviewId" TEXT,
    "productIds" TEXT[],
    "productsJson" TEXT,
    "scheduledAt" TIMESTAMP(3) NOT NULL,
    "sentAt" TIMESTAMP(3),
    "status" TEXT NOT NULL DEFAULT 'pending',
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "error" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EmailQueue_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EmailTemplate" (
    "id" TEXT NOT NULL,
    "shopDomain" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "bodyHtml" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "delayDays" INTEGER NOT NULL DEFAULT 7,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EmailTemplate_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Coupon" (
    "id" TEXT NOT NULL,
    "shopDomain" TEXT NOT NULL,
    "reviewId" TEXT,
    "code" TEXT NOT NULL,
    "discountGid" TEXT,
    "usedAt" TIMESTAMP(3),
    "expiresAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Coupon_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BrandingSettings" (
    "id" TEXT NOT NULL,
    "shopDomain" TEXT NOT NULL,
    "starColor" TEXT NOT NULL DEFAULT '#f5a623',
    "primaryColor" TEXT NOT NULL DEFAULT '#008060',
    "textColor" TEXT NOT NULL DEFAULT '#1a1a1a',
    "bgColor" TEXT NOT NULL DEFAULT '#ffffff',
    "borderColor" TEXT NOT NULL DEFAULT '#e1e3e5',
    "borderRadius" INTEGER NOT NULL DEFAULT 8,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BrandingSettings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WidgetSettings" (
    "id" TEXT NOT NULL,
    "shopDomain" TEXT NOT NULL,
    "handle" TEXT NOT NULL,
    "starColor" TEXT,
    "primaryColor" TEXT,
    "textColor" TEXT,
    "bgColor" TEXT,
    "borderColor" TEXT,
    "borderRadius" INTEGER,
    "fontFamily" TEXT,
    "reviewsPerPage" INTEGER,
    "showDates" BOOLEAN,
    "showVerified" BOOLEAN,
    "starSize" INTEGER,
    "countSize" INTEGER,
    "showCount" BOOLEAN,
    "buttonText" TEXT,
    "requireTitle" BOOLEAN,
    "ratingFontSize" INTEGER,
    "summaryFontSize" INTEGER,
    "paddingVertical" INTEGER,
    "alignment" TEXT,
    "showOn" TEXT,
    "positionVertical" TEXT,
    "widgetTitle" TEXT,
    "showProductReviews" BOOLEAN,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WidgetSettings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "EmailQueue_shopDomain_idx" ON "EmailQueue"("shopDomain");

-- CreateIndex
CREATE INDEX "EmailQueue_scheduledAt_status_idx" ON "EmailQueue"("scheduledAt", "status");

-- CreateIndex
CREATE INDEX "EmailTemplate_shopDomain_idx" ON "EmailTemplate"("shopDomain");

-- CreateIndex
CREATE UNIQUE INDEX "EmailTemplate_shopDomain_type_key" ON "EmailTemplate"("shopDomain", "type");

-- CreateIndex
CREATE UNIQUE INDEX "Coupon_reviewId_key" ON "Coupon"("reviewId");

-- CreateIndex
CREATE INDEX "Coupon_shopDomain_idx" ON "Coupon"("shopDomain");

-- CreateIndex
CREATE UNIQUE INDEX "BrandingSettings_shopDomain_key" ON "BrandingSettings"("shopDomain");

-- CreateIndex
CREATE INDEX "WidgetSettings_shopDomain_idx" ON "WidgetSettings"("shopDomain");

-- CreateIndex
CREATE UNIQUE INDEX "WidgetSettings_shopDomain_handle_key" ON "WidgetSettings"("shopDomain", "handle");

-- AddForeignKey
ALTER TABLE "EmailQueue" ADD CONSTRAINT "EmailQueue_shopDomain_fkey" FOREIGN KEY ("shopDomain") REFERENCES "Shop"("shopDomain") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EmailTemplate" ADD CONSTRAINT "EmailTemplate_shopDomain_fkey" FOREIGN KEY ("shopDomain") REFERENCES "Shop"("shopDomain") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Coupon" ADD CONSTRAINT "Coupon_shopDomain_fkey" FOREIGN KEY ("shopDomain") REFERENCES "Shop"("shopDomain") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Coupon" ADD CONSTRAINT "Coupon_reviewId_fkey" FOREIGN KEY ("reviewId") REFERENCES "Review"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BrandingSettings" ADD CONSTRAINT "BrandingSettings_shopDomain_fkey" FOREIGN KEY ("shopDomain") REFERENCES "Shop"("shopDomain") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WidgetSettings" ADD CONSTRAINT "WidgetSettings_shopDomain_fkey" FOREIGN KEY ("shopDomain") REFERENCES "Shop"("shopDomain") ON DELETE CASCADE ON UPDATE CASCADE;
