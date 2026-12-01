import {
  buildImportAppColumnMap,
  getImportAppConfig,
} from "@/components/settings/import-export/importApps.config";
import { fetchAllProductsForImport } from "@/graphql/queries/products.server";
import { reviewRepository } from "@/repositories/review.repository";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { importService } from "@/services/import.service";
import {
  APP_IMPORT_INTENTS,
  IMPORT_ACTION_INTENTS,
  IMPORT_TYPE,
  PRODUCT_IDENTIFIER_REQUIRED_MESSAGE,
  PROTECTED_IMPORT_INTENTS,
} from "@/utils/constants/import";
import { PLAN_KEYS, isPlanAtLeast } from "@/utils/constants/plans";
import {
  buildAutoColumnMap,
  detectFormat,
  generateCsv,
  parseCsv,
} from "@/utils/helpers/csv";
import { getEffectivePlan } from "@/utils/server/billing-gate";
import { syncMetafieldsForProducts } from "@/utils/server/metafield-sync";

function json(payload, init) {
  return Response.json(payload, init);
}

function parseJsonField(value, fallback = {}) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

async function readCsvText(formData, intent) {
  const csvText = formData.get("csvText");
  if (csvText) return { text: String(csvText) };

  const file = formData.get("file");
  if (!file || typeof file === "string" || file.size === 0) {
    return { response: json({ intent, error: "No file selected." }) };
  }

  try {
    return { text: await file.text() };
  } catch {
    return { response: json({ intent, error: "Could not read the file." }) };
  }
}

function parseRows(text, intent) {
  const rows = parseCsv(String(text));
  if (rows.length === 0) {
    return {
      response: json({
        intent,
        error: "No valid rows found. Make sure the file is a valid CSV with a header row.",
      }),
    };
  }

  return { rows };
}

function buildColumnMap(rows, columnMapJson) {
  const headers = Object.keys(rows[0]);
  return parseJsonField(columnMapJson, buildAutoColumnMap(headers));
}

function mapImportAppColumns(uiColumnMap) {
  return {
    title: uiColumnMap.title,
    comment: uiColumnMap.comment,
    rating: uiColumnMap.rating,
    reviewDate: uiColumnMap.reviewDate,
    name: uiColumnMap.name,
    email: uiColumnMap.email,
    productHandle: uiColumnMap.productIdentifier,
    publicReply: uiColumnMap.publicReply,
    mediaUrls: uiColumnMap.mediaUrls,
    orderId: uiColumnMap.orderId,
    helpfulCount: uiColumnMap.helpfulCount,
    privateNote: uiColumnMap.privateNote,
    reason: uiColumnMap.reason,
  };
}

function getImportType(formData, fallback = IMPORT_TYPE.PRODUCT) {
  const importType = formData.get("importType");
  return Object.values(IMPORT_TYPE).includes(importType) ? importType : fallback;
}

async function syncImportedProductMetafields({ admin, shopDomain, result }) {
  if (!result.productIds?.length) return;

  await syncMetafieldsForProducts(
    admin,
    shopDomain,
    result.productIds.map((productId) => ({ productId }))
  );
}

async function handleExport({ shopDomain }) {
  const reviews = await reviewRepository.list(shopDomain, { take: 50000 });
  const csv = generateCsv(reviews);
  return json({ intent: IMPORT_ACTION_INTENTS.EXPORT, csv });
}

async function handleFetchProducts({ admin }) {
  const products = await fetchAllProductsForImport(admin);
  return json({
    intent: IMPORT_ACTION_INTENTS.FETCH_PRODUCTS,
    products: products.map((product) => ({
      id: product.id.split("/").pop(),
      title: product.title,
      handle: product.handle,
      skus: product.skus,
    })),
  });
}

async function handleCsvImport({ admin, shop, shopDomain, formData }) {
  const intent = IMPORT_ACTION_INTENTS.IMPORT;
  const { text, response } = await readCsvText(formData, intent);
  if (response) return response;

  const { rows, response: rowsResponse } = parseRows(text, intent);
  if (rowsResponse) return rowsResponse;

  const importType = getImportType(formData);
  const format = detectFormat(Object.keys(rows[0]));
  const columnMap = buildColumnMap(rows, formData.get("columnMap"));

  if (importType === IMPORT_TYPE.STORE) {
    const result = await importService.importStoreReviews({
      shopDomain,
      rows,
      columnMap,
      moderationMode: shop?.moderationMode ?? "auto_publish",
      importedFrom: format,
    });

    return json({ intent, importType, ...result });
  }

  if (!columnMap.productHandle) {
    return json({
      intent,
      importType,
      error: PRODUCT_IDENTIFIER_REQUIRED_MESSAGE,
    }, { status: 400 });
  }

  const result = await importService.importReviewsWithProductResolution({
    admin,
    shopDomain,
    rows,
    columnMap,
    moderationMode: shop?.moderationMode ?? "auto_publish",
    importedFrom: format,
    productOverrides: parseJsonField(formData.get("productOverrides"), {}),
  });

  await syncImportedProductMetafields({ admin, shopDomain, result });
  return json({ intent, importType, ...result });
}

async function handleReviewAppImport({ admin, shop, shopDomain, formData, intent }) {
  const importAppKey = intent.replace("import_", "");
  const importAppConfig = getImportAppConfig(importAppKey);
  const csvText = formData.get("csvText");

  if (!csvText) {
    return json({ intent, error: "No CSV file selected." }, { status: 400 });
  }

  const { rows, response } = parseRows(csvText, intent);
  if (response) return response;

  const uiColumnMap = parseJsonField(
    formData.get("columnMap"),
    buildImportAppColumnMap(Object.keys(rows[0]), importAppConfig.fields)
  );
  const columnMap = mapImportAppColumns(uiColumnMap);
  const importType = getImportType(formData, importAppConfig.defaultImportType);

  if (importType === IMPORT_TYPE.PRODUCT && !uiColumnMap.productIdentifier) {
    return json({
      intent,
      error: PRODUCT_IDENTIFIER_REQUIRED_MESSAGE,
    }, { status: 400 });
  }

  const result = importType === IMPORT_TYPE.PRODUCT
    ? await importService.importReviewsWithProductResolution({
      admin,
      shopDomain,
      rows,
      columnMap,
      moderationMode: shop?.moderationMode ?? "auto_publish",
      importedFrom: importAppConfig.key,
    })
    : await importService.importStoreReviews({
      shopDomain,
      rows,
      columnMap,
      moderationMode: shop?.moderationMode ?? "auto_publish",
      importedFrom: importAppConfig.key,
      productTitle: importAppConfig.productTitle,
    });

  await syncImportedProductMetafields({ admin, shopDomain, result });
  return json({ intent, importType, ...result });
}

export async function handleImportReviewsAction({ admin, shopDomain, formData }) {
  const intent = formData.get("intent");
  const shop = await shopSettingsRepository.getByShop(shopDomain);
  const canImportExport = isPlanAtLeast(getEffectivePlan(shop), PLAN_KEYS.PRO);

  if (PROTECTED_IMPORT_INTENTS.includes(intent) && !canImportExport) {
    return json(
      { intent, error: "Upgrade to Spark Pro to use import/export." },
      { status: 403 }
    );
  }

  if (intent === IMPORT_ACTION_INTENTS.EXPORT) {
    return handleExport({ shopDomain });
  }

  if (intent === IMPORT_ACTION_INTENTS.FETCH_PRODUCTS) {
    return handleFetchProducts({ admin });
  }

  if (intent === IMPORT_ACTION_INTENTS.IMPORT) {
    return handleCsvImport({ admin, shop, shopDomain, formData });
  }

  if (APP_IMPORT_INTENTS.includes(intent)) {
    return handleReviewAppImport({ admin, shop, shopDomain, formData, intent });
  }

  return json({ error: "Unknown intent" }, { status: 400 });
}
