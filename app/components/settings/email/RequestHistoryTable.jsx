import RequestDetailModal from "@/components/settings/email/RequestDetailModal";
import RequestHistoryActions from "@/components/settings/email/RequestHistoryActions";
import RequestHistoryEmptyState from "@/components/settings/email/RequestHistoryEmptyState";
import RequestHistoryRow from "@/components/settings/email/RequestHistoryRow";
import { ConfirmModal } from "@/components/modals";
import {
  REQUEST_HISTORY_SEARCH_PLACEHOLDER,
  REQUEST_HISTORY_TABLE_HEADINGS,
  REQUEST_REVIEWS_INTENTS,
  REQUEST_STATUS_FILTER_OPTIONS,
  REQUEST_STATUS_LABELS,
} from "@/utils/constants/emails";
import { getSelectedStatusTab } from "@/utils/helpers/requestHistory";
import {
  BlockStack,
  Box,
  Card,
  ChoiceList,
  Divider,
  IndexFilters,
  IndexTable,
  InlineStack,
  Pagination,
  Text,
  useIndexResourceState,
  useSetIndexFiltersMode,
} from "@shopify/polaris";
import PropTypes from "prop-types";
import { useCallback, useEffect, useMemo, useState } from "react";

RequestHistoryTable.propTypes = {
  rows: PropTypes.arrayOf(PropTypes.object).isRequired,
  total: PropTypes.number.isRequired,
  page: PropTypes.number.isRequired,
  limit: PropTypes.number.isRequired,
  statusFilter: PropTypes.string.isRequired,
  loadingStatus: PropTypes.string,
  searchQuery: PropTypes.string.isRequired,
  autoSendLabel: PropTypes.string.isRequired,
  autoSendEnabled: PropTypes.bool.isRequired,
  smtpConfigured: PropTypes.bool.isRequired,
  pendingCount: PropTypes.number.isRequired,
  failedCount: PropTypes.number.isRequired,
  processNowLoading: PropTypes.bool.isRequired,
  retryFailedLoading: PropTypes.bool.isRequired,
  handleResend: PropTypes.func.isRequired,
  resendingId: PropTypes.string,
  isResendSubmitting: PropTypes.bool.isRequired,
  handleBulkResend: PropTypes.func.isRequired,
  bulkResendLoading: PropTypes.bool.isRequired,
  bulkResendData: PropTypes.object,
  onPageChange: PropTypes.func.isRequired,
  onStatusChange: PropTypes.func.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  onSearchClear: PropTypes.func.isRequired,
  onProcessNow: PropTypes.func.isRequired,
  onRetryFailed: PropTypes.func.isRequired,
  onSetupScheduling: PropTypes.func.isRequired,
  onViewEmailSettings: PropTypes.func.isRequired,
};

export default function RequestHistoryTable({
  rows,
  total,
  page,
  limit,
  statusFilter,
  loadingStatus,
  searchQuery,
  autoSendLabel,
  autoSendEnabled,
  smtpConfigured,
  pendingCount,
  failedCount,
  processNowLoading,
  retryFailedLoading,
  handleResend,
  resendingId,
  isResendSubmitting,
  handleBulkResend,
  bulkResendLoading,
  bulkResendData,
  onPageChange,
  onStatusChange,
  onSearchChange,
  onSearchClear,
  onProcessNow,
  onRetryFailed,
  onSetupScheduling,
  onViewEmailSettings,
}) {
  const { mode, setMode } = useSetIndexFiltersMode();
  const { selectedResources, allResourcesSelected, handleSelectionChange } =
    useIndexResourceState(rows);

  const [detailRow, setDetailRow] = useState(null);
  const [bulkConfirmOpen, setBulkConfirmOpen] = useState(false);

  const hasActiveFilters = statusFilter !== "all" || searchQuery.trim() !== "";
  const totalPages = Math.ceil(total / limit);

  // Clear selection after bulk resend completes
  useEffect(() => {
    if (
      bulkResendData?.intent === REQUEST_REVIEWS_INTENTS.BULK_RESEND &&
      bulkResendData?.success
    ) {
      handleSelectionChange("page", false);
    }
  }, [bulkResendData, handleSelectionChange]);

  const tabs = useMemo(
    () => REQUEST_STATUS_FILTER_OPTIONS.map((option) => ({ id: option.value, content: option.label })),
    []
  );

  const statusFilterConfig = useMemo(
    () => [{
      key: "status",
      label: "Status",
      filter: (
        <ChoiceList
          title="Status"
          titleHidden
          choices={REQUEST_STATUS_FILTER_OPTIONS}
          selected={[statusFilter]}
          onChange={(selected) => onStatusChange(selected[0] || "all")}
        />
      ),
      shortcut: true,
    }],
    [statusFilter, onStatusChange]
  );

  const appliedFilters = useMemo(
    () => statusFilter === "all" ? [] : [{
      key: "status",
      label: `Status: ${REQUEST_STATUS_LABELS[statusFilter] || statusFilter}`,
      onRemove: () => onStatusChange("all"),
    }],
    [statusFilter, onStatusChange]
  );

  const clearAllFilters = useCallback(() => {
    onSearchClear();
    onStatusChange("all");
  }, [onSearchClear, onStatusChange]);

  const handleRowClick = useCallback((row) => {
    setDetailRow(row);
  }, []);

  const handleDetailResend = useCallback(() => {
    if (detailRow) {
      handleResend(detailRow.id);
      setDetailRow(null);
    }
  }, [detailRow, handleResend]);

  const handleBulkConfirm = useCallback(() => {
    setBulkConfirmOpen(false);
    handleBulkResend(selectedResources);
  }, [handleBulkResend, selectedResources]);

  return (
    <>
      <Card padding="0">
        <Box padding="400">
          <InlineStack align="space-between" blockAlign="center" gap="300" wrap>
            <BlockStack gap="050">
              <Text variant="headingMd" fontWeight="semibold">Request History</Text>
              <Text variant="bodySm" tone="subdued">
                Per-product review requests sent to customers. {autoSendLabel}
              </Text>
            </BlockStack>
            <RequestHistoryActions
              smtpConfigured={smtpConfigured}
              pendingCount={pendingCount}
              failedCount={failedCount}
              processNowLoading={processNowLoading}
              retryFailedLoading={retryFailedLoading}
              onProcessNow={onProcessNow}
              onRetryFailed={onRetryFailed}
            />
          </InlineStack>
        </Box>

        <Divider />

        <IndexFilters
          queryValue={searchQuery}
          queryPlaceholder={REQUEST_HISTORY_SEARCH_PLACEHOLDER}
          onQueryChange={onSearchChange}
          onQueryClear={onSearchClear}
          onClearAll={clearAllFilters}
          cancelAction={{ onAction: onSearchClear }}
          tabs={tabs}
          selected={getSelectedStatusTab(statusFilter)}
          onSelect={(index) => onStatusChange(REQUEST_STATUS_FILTER_OPTIONS[index]?.value || "all")}
          filters={statusFilterConfig}
          appliedFilters={appliedFilters}
          mode={mode}
          setMode={setMode}
        />

        <IndexTable
          resourceName={{ singular: "request", plural: "requests" }}
          itemCount={rows.length}
          headings={REQUEST_HISTORY_TABLE_HEADINGS}
          loading={!!loadingStatus}
          selectable
          selectedItemsCount={allResourcesSelected ? "All" : selectedResources.length}
          onSelectionChange={handleSelectionChange}
          promotedBulkActions={[{
            content: `Resend ${selectedResources.length} selected`,
            onAction: () => setBulkConfirmOpen(true),
            disabled: bulkResendLoading,
          }]}
          emptyState={
            <RequestHistoryEmptyState
              hasActiveFilters={hasActiveFilters}
              autoSendEnabled={autoSendEnabled}
              onSetupScheduling={onSetupScheduling}
              onViewEmailSettings={onViewEmailSettings}
            />
          }
        >
          {rows.map((row, idx) => (
            <RequestHistoryRow
              key={row.id}
              row={row}
              idx={idx}
              selected={selectedResources.includes(row.id)}
              handleResend={handleResend}
              resendingId={resendingId}
              isResendSubmitting={isResendSubmitting}
              onRowClick={handleRowClick}
            />
          ))}
        </IndexTable>

        {rows.length > 0 && (
          <>
            <Divider />
            <Box padding="400">
              <InlineStack align="center">
                <Pagination
                  hasPrevious={page > 1}
                  onPrevious={() => onPageChange(page - 1)}
                  hasNext={page < totalPages}
                  onNext={() => onPageChange(page + 1)}
                  label={`Page ${page} of ${Math.max(1, totalPages)}`}
                />
              </InlineStack>
            </Box>
          </>
        )}
      </Card>

      <RequestDetailModal
        row={detailRow}
        onClose={() => setDetailRow(null)}
        onResend={handleDetailResend}
        resendingId={resendingId}
        isResendSubmitting={isResendSubmitting}
      />

      <ConfirmModal
        open={bulkConfirmOpen}
        title="Resend selected emails"
        message={`Re-queue ${selectedResources.length} selected email${selectedResources.length === 1 ? "" : "s"} for sending? Rows where resend is not available will be skipped automatically.`}
        onConfirm={handleBulkConfirm}
        onClose={() => setBulkConfirmOpen(false)}
      />
    </>
  );
}
