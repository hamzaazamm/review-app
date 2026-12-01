export const REVIEW_APPS = [
  {
    name: "Judge.me",
    key: "judgeme",
    description: "Import product reviews from Judge.me CSV exports.",
    available: true,
    logo: "https://cdn.shopify.com/app-store/listing_images/8cada0f5da411a64e756606bb036f1ed/icon/CIfp9fWd34sDEAE=.png",
  },
  {
    name: "AliExpress",
    key: "aliexpress",
    description: "Import reviews from AliExpress CSV exports.",
    available: true,
    logo: "https://www.google.com/s2/favicons?domain=aliexpress.com&sz=64",
  },
  {
    name: "Loox",
    key: "loox",
    description: "Loox review imports are coming soon.",
    available: false,
    logo: "https://www.google.com/s2/favicons?domain=loox.io&sz=64",
  },
  {
    name: "Stamped",
    key: "stamped",
    description: "Stamped review imports are coming soon.",
    available: false,
    logo: "https://www.google.com/s2/favicons?domain=stamped.io&sz=64",
  },
  {
    name: "Ryviu",
    key: "ryviu",
    description: "Ryviu review imports are coming soon.",
    available: false,
    logo: "https://www.google.com/s2/favicons?domain=ryviu.com&sz=64",
  },
];

const JUDGEME_FIELDS = [
  { key: "title", label: "Review title", required: false, defaultHeader: "title" },
  { key: "comment", label: "Review body", required: true, defaultHeader: "body" },
  { key: "rating", label: "Rating", required: true, defaultHeader: "rating" },
  { key: "reviewDate", label: "Review date", required: false, defaultHeader: "review_date" },
  { key: "name", label: "Reviewer name", required: false, defaultHeader: "reviewer_name" },
  { key: "email", label: "Reviewer email", required: false, defaultHeader: "reviewer_email" },
  { key: "productIdentifier", label: "Product handle or ID", required: false, defaultHeader: "product_handle" },
  { key: "publicReply", label: "Public reply", required: false, defaultHeader: "reply" },
  { key: "mediaUrls", label: "Picture URLs", required: false, defaultHeader: "picture_urls" },
];

const ALIEXPRESS_FIELDS = [
  { key: "title", label: "Review title", required: false, defaultHeader: "buyerproductfeedback" },
  { key: "comment", label: "Review body", required: true, defaultHeader: "buyerfeedback" },
  { key: "rating", label: "Rating", required: true, defaultHeader: "evaluation" },
  { key: "reviewDate", label: "Review date", required: false, defaultHeader: "evaldata" },
  { key: "name", label: "Reviewer name", required: false, defaultHeader: "buyername" },
  { key: "privateNote", label: "Buyer country", required: false, defaultHeader: "buyercountry" },
  { key: "orderId", label: "External review ID", required: false, defaultHeader: "evaluationid" },
  { key: "helpfulCount", label: "Helpful votes", required: false, defaultHeader: "upvotecount" },
  { key: "publicReply", label: "Public reply", required: false, defaultHeader: "buyertranslationfeedback" },
  { key: "reason", label: "Source status", required: false, defaultHeader: "status" },
];

const JUDGEME_SAMPLE_CSV = [
  "title,body,rating,review_date,reviewer_name,reviewer_email,product_id,product_handle,reply,picture_urls",
  '"Amazing quality","The product arrived quickly and works perfectly.",5,2026-05-14,"Sarah Khan",sarah@example.com,,,"Thank you for your review!","https://example.com/review-photo.jpg"',
].join("\n");

const ALIEXPRESS_SAMPLE_CSV = [
  "buyerName,buyerCountry,Evaluation,buyerFeedback,buyerProductFeedBack,buyerTranslationFeedback,downVoteCount,upVoteCount,evalData,evaluationId,responsiveness,warrantyService,functionality,status",
  'John Smith,United States,5,"Excellent experience overall.","Product quality exceeded expectations.","Translation was clear and accurate.",1,24,2026-05-10 09:15:22 UTC,EVL-10001,5,5,5,published',
].join("\n");

export const IMPORT_APP_CONFIGS = {
  judgeme: {
    key: "judgeme",
    name: "Judge.me",
    defaultImportType: "product_reviews",
    fields: JUDGEME_FIELDS,
    sampleCsv: JUDGEME_SAMPLE_CSV,
    sampleFileName: "judgeme-sample.csv",
    productTitle: "Judge.me review",
    dropzoneTitle: "Add Judge.me CSV",
    sampleDescription:
      "Download a sample CSV with the Judge.me columns. Product handle or ID is optional; Spark will generate an internal 13-digit product ID.",
  },
  aliexpress: {
    key: "aliexpress",
    name: "AliExpress",
    defaultImportType: "store_reviews",
    fields: ALIEXPRESS_FIELDS,
    sampleCsv: ALIEXPRESS_SAMPLE_CSV,
    sampleFileName: "aliexpress-sample.csv",
    productTitle: "AliExpress review",
    dropzoneTitle: "Add AliExpress CSV",
    sampleDescription:
      "Download a sample CSV with all AliExpress columns. Spark will import only the fields that match your review database.",
  },
};

export function getImportAppConfig(key) {
  return IMPORT_APP_CONFIGS[key] || IMPORT_APP_CONFIGS.judgeme;
}

export function buildImportAppColumnMap(headers, fields) {
  const headerSet = new Set(headers);
  const map = {};

  for (const field of fields) {
    if (field.key === "productIdentifier") {
      if (headerSet.has("product_handle")) map[field.key] = "product_handle";
      else if (headerSet.has("product_id")) map[field.key] = "product_id";
      continue;
    }

    if (headerSet.has(field.defaultHeader)) map[field.key] = field.defaultHeader;
  }

  return map;
}
