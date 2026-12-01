import {
  CSV_FILE_ERRORS,
  IMPORT_TYPE,
  PRODUCT_IDENTIFIER_REQUIRED_MESSAGE,
  SKIP_OPTION,
} from "@/utils/constants/import";
import { APP_PATHS } from "@/utils/constants/paths";
import { downloadCsv, parseCsv } from "@/utils/helpers/csv";
import { buildImportAppColumnMap } from "@/components/settings/import-export/importApps.config";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";

export function useImportAppModal({ activeApp, open, onClose, fetcher }) {
  const navigate = useNavigate();

  const [importType, setImportType] = useState(activeApp.defaultImportType);
  const [csvText, setCsvText] = useState("");
  const [headers, setHeaders] = useState([]);
  const [rowCount, setRowCount] = useState(0);
  const [fileName, setFileName] = useState("");
  const [columnMap, setColumnMap] = useState({});
  const [fileError, setFileError] = useState("");

  const isSubmitting = fetcher.state === "submitting";
  const isProductImport = importType === IMPORT_TYPE.PRODUCT;
  const hasFile = Boolean(csvText);
  const hasHeaders = headers.length > 0;

  const visibleFields = useMemo(
    () =>
      activeApp.fields.filter(
        (field) => isProductImport || field.key !== "productIdentifier"
      ),
    [activeApp.fields, isProductImport]
  );

  const headerOptions = useMemo(
    () => [SKIP_OPTION, ...headers.map((header) => ({ label: header, value: header }))],
    [headers]
  );

  useEffect(() => {
    if (open) setImportType(activeApp.defaultImportType);
  }, [activeApp.defaultImportType, open]);

  const resetFileState = useCallback(() => {
    setCsvText("");
    setHeaders([]);
    setRowCount(0);
    setFileName("");
    setColumnMap({});
    setFileError("");
  }, []);

  const handleClose = useCallback(() => {
    resetFileState();
    onClose();
  }, [onClose, resetFileState]);

  const handleResetImport = useCallback(() => {
    resetFileState();
    setImportType(activeApp.defaultImportType);
  }, [activeApp.defaultImportType, resetFileState]);

  const handleViewReviews = useCallback(() => {
    handleClose();
    navigate(APP_PATHS.reviews);
  }, [handleClose, navigate]);

  const handleDownloadSample = useCallback(
    () => downloadCsv(activeApp.sampleCsv, activeApp.sampleFileName),
    [activeApp.sampleCsv, activeApp.sampleFileName]
  );

  const handleDrop = useCallback(
    (_droppedFiles, acceptedFiles, rejectedFiles) => {
      if (rejectedFiles.length > 0) {
        setFileError(CSV_FILE_ERRORS.INVALID_FILE);
        return;
      }
      const file = acceptedFiles[0];
      if (!file) return;
      setFileError("");
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = String(event.target.result || "");
        const rows = parseCsv(text);
        if (rows.length === 0) {
          setFileError(CSV_FILE_ERRORS.NO_ROWS);
          return;
        }
        const nextHeaders = Object.keys(rows[0]);
        setCsvText(text);
        setHeaders(nextHeaders);
        setRowCount(rows.length);
        setFileName(file.name);
        setColumnMap(buildImportAppColumnMap(nextHeaders, activeApp.fields));
      };
      reader.readAsText(file);
    },
    [activeApp.fields]
  );

  const handleImport = useCallback(() => {
    const missing = visibleFields.filter((field) => field.required && !columnMap[field.key]);
    if (missing.length > 0) {
      setFileError(
        `Required fields not mapped: ${missing.map((field) => field.label).join(", ")}`
      );
      return;
    }
    if (isProductImport && !columnMap.productIdentifier) {
      setFileError(PRODUCT_IDENTIFIER_REQUIRED_MESSAGE);
      return;
    }
    const formData = new FormData();
    formData.append("intent", `import_${activeApp.key}`);
    formData.append("importType", importType);
    formData.append("csvText", csvText);
    formData.append("columnMap", JSON.stringify(columnMap));
    fetcher.submit(formData, { method: "POST" });
  }, [activeApp.key, columnMap, csvText, fetcher, importType, isProductImport, visibleFields]);

  const handleColumnMapChange = useCallback((fieldKey, value) => {
    setColumnMap((prev) => ({ ...prev, [fieldKey]: value }));
  }, []);

  const handleImportTypeChange = useCallback((selected) => {
    setImportType(selected);
    setFileError("");
  }, []);

  return {
    importType,
    rowCount,
    fileName,
    columnMap,
    fileError,
    isSubmitting,
    isProductImport,
    hasFile,
    hasHeaders,
    visibleFields,
    headerOptions,
    handleClose,
    handleResetImport,
    handleViewReviews,
    handleDownloadSample,
    handleDrop,
    handleImport,
    handleColumnMapChange,
    handleImportTypeChange,
  };
}
