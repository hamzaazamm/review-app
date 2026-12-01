import {
  CSV_FILE_ERRORS,
  DEFAULT_IDENTIFIER_TYPE,
  IMPORT_ACTION_INTENTS,
  IMPORT_RESULT_LABELS,
  IMPORT_TEMPLATE_FILENAMES,
  IMPORT_TYPE,
  IMPORT_UPGRADE_FEATURES,
  NO_MATCH_OPTION,
  PRODUCT_IMPORT_STEPS,
  PRODUCT_MAP_PAGE_SIZE,
  SKIP_OPTION,
  STEP,
  STORE_IMPORT_STEPS,
  STORE_TEMPLATE_HREF,
  TEMPLATE_HREF,
} from "@/utils/constants/import";
import { APP_PATHS } from "@/utils/constants/paths";
import {
  IMPORT_FIELDS,
  buildAutoColumnMap,
  findProductByIdentifier,
  getProductOptionLabel,
  parseCsv,
} from "@/utils/helpers/csv";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useFetcher, useNavigate } from "react-router";

export function useImportCard({ fetcher, canImportExport }) {
  const navigate = useNavigate();
  const productFetcher = useFetcher();

  const [importType, setImportType] = useState(null);
  const [step, setStep] = useState(STEP.UPLOAD);
  const [csvText, setCsvText] = useState("");
  const [headers, setHeaders] = useState([]);
  const [rowCount, setRowCount] = useState(0);
  const [fileName, setFileName] = useState("");
  const [columnMap, setColumnMap] = useState({});
  const [fileError, setFileError] = useState("");
  const [mappingError, setMappingError] = useState("");
  const [identifierType, setIdentifierType] = useState(DEFAULT_IDENTIFIER_TYPE);
  const [shopifyProducts, setShopifyProducts] = useState([]);
  const [autoMatches, setAutoMatches] = useState({});
  const [productOverrides, setProductOverrides] = useState({});
  const [parsedRows, setParsedRows] = useState([]);
  const [productMapPage, setProductMapPage] = useState(1);
  const [upgradeFeature, setUpgradeFeature] = useState(null);

  const result = fetcher.data?.intent === IMPORT_ACTION_INTENTS.IMPORT ? fetcher.data : null;
  const isSubmitting =
    fetcher.state === "submitting" &&
    fetcher.formData?.get("intent") === IMPORT_ACTION_INTENTS.IMPORT;
  const issueCount = result?.errors?.length ?? 0;
  const alreadyImportedCount = result ? Math.max((result.skipped ?? 0) - issueCount, 0) : 0;

  const isStoreImport = importType === IMPORT_TYPE.STORE;
  const importSteps = isStoreImport ? STORE_IMPORT_STEPS : PRODUCT_IMPORT_STEPS;
  const importResultLabel =
    IMPORT_RESULT_LABELS[importType] ?? IMPORT_RESULT_LABELS[IMPORT_TYPE.PRODUCT];
  const isLoadingProducts = productFetcher.state !== "idle";
  const productFetchError =
    productFetcher.data?.intent === IMPORT_ACTION_INTENTS.FETCH_PRODUCTS
      ? productFetcher.data.error
      : null;

  const headerOptions = [SKIP_OPTION, ...headers.map((h) => ({ label: h, value: h }))];
  const activeImportStep = isStoreImport
    ? Math.min(step, STEP.MAPPING)
    : Math.min(step, STEP.PRODUCT_MAP);
  const stepProgress = Math.round(
    ((activeImportStep - 1) / (importSteps.length - 1)) * 100
  );
  const templateHref = isStoreImport ? STORE_TEMPLATE_HREF : TEMPLATE_HREF;
  const templateFileName =
    IMPORT_TEMPLATE_FILENAMES[importType] ?? IMPORT_TEMPLATE_FILENAMES[IMPORT_TYPE.PRODUCT];

  const uniqueProductValues = useMemo(() => {
    if (!headers.length || !columnMap.productHandle) return [];
    const col = columnMap.productHandle;
    return [...new Set(parsedRows.map((r) => r[col]).filter(Boolean))];
  }, [headers.length, parsedRows, columnMap]);

  const productOptions = useMemo(
    () => [
      NO_MATCH_OPTION,
      ...shopifyProducts.map((p) => ({
        label: getProductOptionLabel(p, identifierType),
        value: p.id,
      })),
    ],
    [identifierType, shopifyProducts]
  );

  const matchedCount = uniqueProductValues.filter(
    (val) => productOverrides[val] || autoMatches[val]
  ).length;
  const productMapTotalPages = Math.max(
    1,
    Math.ceil(uniqueProductValues.length / PRODUCT_MAP_PAGE_SIZE)
  );
  const paginatedProductValues = uniqueProductValues.slice(
    (productMapPage - 1) * PRODUCT_MAP_PAGE_SIZE,
    productMapPage * PRODUCT_MAP_PAGE_SIZE
  );

  useEffect(() => {
    if (productFetcher.data?.products) setShopifyProducts(productFetcher.data.products);
  }, [productFetcher.data]);

  useEffect(() => {
    const matches = {};
    for (const val of uniqueProductValues) {
      const found = findProductByIdentifier(shopifyProducts, val, identifierType);
      if (found) matches[val] = found.id;
    }
    setAutoMatches(matches);
  }, [identifierType, shopifyProducts, uniqueProductValues]);

  useEffect(() => {
    if (result?.imported !== undefined) setStep(STEP.RESULT);
  }, [result]);

  useEffect(() => {
    if (productMapPage > productMapTotalPages) setProductMapPage(productMapTotalPages);
  }, [productMapPage, productMapTotalPages]);

  const handleGoToUpload = useCallback(() => setStep(STEP.UPLOAD), []);
  const handleGoToMapping = useCallback(() => setStep(STEP.MAPPING), []);
  const handleGoToProductMap = useCallback(() => setStep(STEP.PRODUCT_MAP), []);

  const handleGoToProductIdentifier = useCallback(() => {
    if (!canImportExport) {
      setUpgradeFeature(IMPORT_UPGRADE_FEATURES.CSV_PRODUCT);
      return;
    }
    setStep(STEP.PRODUCT_IDENTIFIER);
    productFetcher.submit(
      { intent: IMPORT_ACTION_INTENTS.FETCH_PRODUCTS },
      { method: "POST" }
    );
  }, [canImportExport, productFetcher]);

  const handleFileUpload = useCallback((file) => {
    if (!file) return;
    setFileError("");
    const reader = new FileReader();
    reader.onload = (evt) => {
      const text = evt.target.result;
      const rows = parseCsv(text);
      if (rows.length === 0) {
        setFileError(CSV_FILE_ERRORS.NO_ROWS);
        return;
      }
      const hdrs = Object.keys(rows[0]);
      setCsvText(text);
      setHeaders(hdrs);
      setParsedRows(rows);
      setRowCount(rows.length);
      setFileName(file.name);
      setColumnMap(buildAutoColumnMap(hdrs));
      setStep(STEP.MAPPING);
    };
    reader.readAsText(file);
  }, []);

  const handleFileDrop = useCallback(
    (_droppedFiles, acceptedFiles, rejectedFiles) => {
      if (rejectedFiles.length > 0) {
        setFileError(CSV_FILE_ERRORS.INVALID_FILE);
        return;
      }
      handleFileUpload(acceptedFiles[0]);
    },
    [handleFileUpload]
  );

  const handleMappingChange = useCallback((fieldKey, value) => {
    setColumnMap((prev) => {
      const next = { ...prev };
      if (value) next[fieldKey] = value;
      else delete next[fieldKey];
      return next;
    });
  }, []);

  const handleProductColumnChange = useCallback((val) => {
    setColumnMap((prev) => ({ ...prev, productHandle: val }));
    setProductOverrides({});
    setProductMapPage(1);
  }, []);

  const handleIdentifierTypeChange = useCallback((val) => {
    setIdentifierType(val);
    setProductOverrides({});
    setProductMapPage(1);
  }, []);

  const handleProductOverrideChange = useCallback((val, productId) => {
    setProductOverrides((prev) => ({ ...prev, [val]: productId }));
  }, []);

  const handleImport = useCallback(() => {
    if (!canImportExport) {
      setUpgradeFeature(IMPORT_UPGRADE_FEATURES.CSV);
      return;
    }
    const missing = IMPORT_FIELDS.filter((f) => f.required && !columnMap[f.key]).map(
      (f) => f.label
    );
    if (missing.length > 0) {
      setMappingError(`Required fields not mapped: ${missing.join(", ")}`);
      return;
    }
    setMappingError("");
    const fd = new FormData();
    fd.append("intent", IMPORT_ACTION_INTENTS.IMPORT);
    fd.append("importType", importType || IMPORT_TYPE.PRODUCT);
    fd.append("csvText", csvText);
    fd.append("columnMap", JSON.stringify(columnMap));
    fd.append("identifierType", identifierType);
    fd.append("productOverrides", JSON.stringify({ ...autoMatches, ...productOverrides }));
    fetcher.submit(fd, { method: "POST" });
  }, [
    canImportExport,
    csvText,
    columnMap,
    fetcher,
    importType,
    identifierType,
    autoMatches,
    productOverrides,
  ]);

  const handleReset = useCallback(() => {
    setImportType(null);
    setStep(STEP.UPLOAD);
    setCsvText("");
    setHeaders([]);
    setRowCount(0);
    setFileName("");
    setColumnMap({});
    setFileError("");
    setMappingError("");
    setProductMapPage(1);
  }, []);

  const handleViewReviews = useCallback(() => navigate(APP_PATHS.reviews), [navigate]);

  const closeUpgradeModal = useCallback(() => setUpgradeFeature(null), []);

  return {
    importType,
    setImportType,
    step,
    upgradeFeature,
    closeUpgradeModal,
    result,
    isSubmitting,
    issueCount,
    alreadyImportedCount,
    isStoreImport,
    importSteps,
    importResultLabel,
    isLoadingProducts,
    productFetchError,
    headerOptions,
    activeImportStep,
    stepProgress,
    templateHref,
    templateFileName,
    uniqueProductValues,
    productOptions,
    matchedCount,
    productMapTotalPages,
    paginatedProductValues,
    headers,
    rowCount,
    fileName,
    columnMap,
    fileError,
    mappingError,
    identifierType,
    autoMatches,
    productOverrides,
    productMapPage,
    setProductMapPage,
    handleGoToUpload,
    handleGoToMapping,
    handleGoToProductIdentifier,
    handleGoToProductMap,
    handleFileDrop,
    handleMappingChange,
    handleProductColumnChange,
    handleIdentifierTypeChange,
    handleProductOverrideChange,
    handleImport,
    handleReset,
    handleViewReviews,
  };
}
