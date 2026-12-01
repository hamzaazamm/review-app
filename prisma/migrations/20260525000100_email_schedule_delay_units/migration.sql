ALTER TABLE "Shop"
ADD COLUMN "emailDelayUnit" TEXT NOT NULL DEFAULT 'days',
ADD COLUMN "emailReminderUnit" TEXT NOT NULL DEFAULT 'days';
