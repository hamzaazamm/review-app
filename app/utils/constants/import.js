const TEMPLATE_CSV =
    "product_handle,name,email,rating,title,comment,date,public_reply,picture_urls\n" +
    "blue-t-shirt,John Smith,john@example.com,5,Great product!,Really happy with this purchase.,2024-01-15,,\n" +
    "red-shoes,Jane Doe,jane@example.com,4,Good shoes,Comfortable but a bit tight.,2024-02-20,Thank you for the feedback!,";

const STORE_TEMPLATE_CSV =
    "name,email,rating,title,comment,date,public_reply,picture_urls\n" +
    "John Smith,john@example.com,5,Great store!,The buying experience was smooth.,2024-01-15,,\n" +
    "Jane Doe,jane@example.com,4,Helpful team,Support answered quickly.,2024-02-20,Thanks for shopping with us!,";

export const TEMPLATE_HREF =
    "data:text/csv;charset=utf-8," + encodeURIComponent(TEMPLATE_CSV);

export const STORE_TEMPLATE_HREF =
    "data:text/csv;charset=utf-8," + encodeURIComponent(STORE_TEMPLATE_CSV);

export const STEP = {
    UPLOAD: 1,
    MAPPING: 2,
    PRODUCT_IDENTIFIER: 3,
    PRODUCT_MAP: 4,
    RESULT: 5,
};

export const IMPORT_TYPE = {
    PRODUCT: "product_reviews",
    STORE: "store_reviews",
};

export const IMPORT_ACTION_INTENTS = {
    EXPORT: "export",
    IMPORT: "import",
    FETCH_PRODUCTS: "fetchProducts",
    IMPORT_JUDGEME: "import_judgeme",
    IMPORT_ALIEXPRESS: "import_aliexpress",
};

export const APP_IMPORT_INTENTS = [
    IMPORT_ACTION_INTENTS.IMPORT_JUDGEME,
    IMPORT_ACTION_INTENTS.IMPORT_ALIEXPRESS,
];

export const PROTECTED_IMPORT_INTENTS = [
    IMPORT_ACTION_INTENTS.EXPORT,
    IMPORT_ACTION_INTENTS.IMPORT,
    IMPORT_ACTION_INTENTS.FETCH_PRODUCTS,
    ...APP_IMPORT_INTENTS,
];

export const PRODUCT_IMPORT_STEPS = [
    { value: STEP.UPLOAD, title: "Upload file", description: "Add your CSV" },
    { value: STEP.MAPPING, title: "Map columns", description: "Match review fields" },
    { value: STEP.PRODUCT_IDENTIFIER, title: "Product identifier", description: "Choose ID type" },
    { value: STEP.PRODUCT_MAP, title: "Map products", description: "Confirm matches" },
];

export const STORE_IMPORT_STEPS = [
    { value: STEP.UPLOAD, title: "Upload file", description: "Add store CSV" },
    { value: STEP.MAPPING, title: "Map columns", description: "Match review fields" },
];

export const PRODUCT_MAP_PAGE_SIZE = 10;

export const SKIP_OPTION = { label: "-- Skip this field --", value: "" };

export const IDENTIFIER_LABELS = {
    handle: "Product Handle",
    url: "Product URL",
    id: "Product ID",
    sku: "Product SKU",
};

export const DEFAULT_IDENTIFIER_TYPE = "handle";

export const NO_MATCH_OPTION = { label: "-- No match --", value: "" };

export const IMPORT_RESULT_LABELS = {
    [IMPORT_TYPE.PRODUCT]: "Product reviews",
    [IMPORT_TYPE.STORE]: "Store reviews",
};

export const IMPORT_TEMPLATE_FILENAMES = {
    [IMPORT_TYPE.PRODUCT]: "spark-reviews-import-template.csv",
    [IMPORT_TYPE.STORE]: "spark-store-reviews-import-template.csv",
};

export const IMPORT_UPGRADE_FEATURES = {
    CSV: "CSV import",
    CSV_PRODUCT: "CSV product review import",
    CSV_EXPORT: "CSV export",
    REVIEW_APP: "Review app import",
    IMPORT_EXPORT: "Import & Export",
};

export const CSV_FILE_ERRORS = {
    INVALID_FILE: "Please upload a valid CSV file.",
    NO_ROWS: "No valid rows found in this file. Make sure it has a header row.",
};

export const PRODUCT_IDENTIFIER_REQUIRED_MESSAGE =
    "Product reviews need a product handle or product ID column. Choose Store reviews if you do not want to match products.";

