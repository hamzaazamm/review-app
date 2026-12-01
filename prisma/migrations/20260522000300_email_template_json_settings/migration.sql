ALTER TABLE "EmailTemplate"
ADD COLUMN "settings" JSONB NOT NULL DEFAULT '{}'::jsonb;

UPDATE "EmailTemplate"
SET "settings" = jsonb_build_object(
  'templateName', "templateName",
  'reviewType', "reviewType",
  'reviewTrigger', "reviewTrigger",
  'showStarsHelpText', "showStarsHelpText",
  'isFavorite', "isFavorite",
  'accentColor', "accentColor",
  'starColor', "starColor",
  'ctaText', "ctaText",
  'starCount', "starCount"
);

ALTER TABLE "EmailTemplate"
DROP COLUMN "templateName",
DROP COLUMN "reviewType",
DROP COLUMN "reviewTrigger",
DROP COLUMN "showStarsHelpText",
DROP COLUMN "isFavorite",
DROP COLUMN "accentColor",
DROP COLUMN "starColor",
DROP COLUMN "ctaText",
DROP COLUMN "starCount";
