-- Create new table
CREATE TABLE "ShopNotificationSettings" (
  "shopDomain"               TEXT NOT NULL PRIMARY KEY,
  "notifEmail1"              TEXT,
  "notifEmail2"              TEXT,
  "notifEmail3"              TEXT,
  "notifNewReview"           BOOLEAN NOT NULL DEFAULT true,
  "notifCopyToCustomerEmail" BOOLEAN NOT NULL DEFAULT false,
  "notifNegativeThreshold"   TEXT NOT NULL DEFAULT 'none',
  "notifNegativeAltEnabled"  BOOLEAN NOT NULL DEFAULT false,
  "notifNegativeEmail1"      TEXT,
  "notifNegativeEmail2"      TEXT,
  "notifNegativeEmail3"      TEXT,
  CONSTRAINT "ShopNotificationSettings_shopDomain_fkey"
    FOREIGN KEY ("shopDomain") REFERENCES "Shop"("shopDomain") ON DELETE CASCADE ON UPDATE CASCADE
);

-- Migrate existing data
INSERT INTO "ShopNotificationSettings"
  ("shopDomain","notifEmail1","notifEmail2","notifEmail3","notifNewReview",
   "notifCopyToCustomerEmail","notifNegativeThreshold","notifNegativeAltEnabled",
   "notifNegativeEmail1","notifNegativeEmail2","notifNegativeEmail3")
SELECT
  "shopDomain","notifEmail1","notifEmail2","notifEmail3","notifNewReview",
  "notifCopyToCustomerEmail","notifNegativeThreshold","notifNegativeAltEnabled",
  "notifNegativeEmail1","notifNegativeEmail2","notifNegativeEmail3"
FROM "Shop"
ON CONFLICT ("shopDomain") DO NOTHING;

-- Drop notif columns from Shop
ALTER TABLE "Shop" DROP COLUMN IF EXISTS "notifEmail1";
ALTER TABLE "Shop" DROP COLUMN IF EXISTS "notifEmail2";
ALTER TABLE "Shop" DROP COLUMN IF EXISTS "notifEmail3";
ALTER TABLE "Shop" DROP COLUMN IF EXISTS "notifNewReview";
ALTER TABLE "Shop" DROP COLUMN IF EXISTS "notifCopyToCustomerEmail";
ALTER TABLE "Shop" DROP COLUMN IF EXISTS "notifNegativeThreshold";
ALTER TABLE "Shop" DROP COLUMN IF EXISTS "notifNegativeAltEnabled";
ALTER TABLE "Shop" DROP COLUMN IF EXISTS "notifNegativeEmail1";
ALTER TABLE "Shop" DROP COLUMN IF EXISTS "notifNegativeEmail2";
ALTER TABLE "Shop" DROP COLUMN IF EXISTS "notifNegativeEmail3";
