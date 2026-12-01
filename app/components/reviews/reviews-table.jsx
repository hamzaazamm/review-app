import { DeleteReviewsModal } from "@/components/modals";
import ReviewTableRow from "@/components/reviews/ReviewTableRow";
import { useReviewsTable } from "@/hooks";
import { REVIEW_TABLE_HEADINGS } from "@/utils/constants/dashboard";
import { REVIEW_SORT_OPTIONS } from "@/utils/constants/reviews";
import {
  Box,
  Card,
  Divider,
  EmptyState,
  IndexFilters,
  IndexTable,
  InlineStack,
  Pagination,
  SkeletonBodyText,
  Text,
} from "@shopify/polaris";
import { PlusIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";

export default function ReviewsTable({
  reviews,
  total,
  page,
  pageSize,
  tabCounts,
  starColor,
  onRowClick,
  loading,
  onAddWidgets,
  addWidgetsLoading,
  showAddWidgetsAction = true,
}) {
  const {
    selected,
    queryValue,
    sortSelected,
    mode,
    setMode,
    tabs,
    filters,
    appliedFilters,
    promotedBulkActions,
    bulkActions,
    selectedResources,
    allResourcesSelected,
    handleSelectionChange,
    handleQueryChange,
    handleCancelSearch,
    handleClearAll,
    handleTabChange,
    handleSortChange,
    updateURL,
    isBulkSubmitting,
    clickedRowId,
    handleRowClick,
    actionRowId,
    isRowActionLoading,
    handleRowAction,
    deleteTargetId,
    setDeleteTargetId,
    handleConfirmDelete,
    bulkDeletePending,
    setBulkDeletePending,
    handleBulkDeleteConfirm,
  } = useReviewsTable({ tabCounts, reviews });

  const totalPages = Math.ceil(total / pageSize);

  const skeletonRows = Array.from({ length: 5 }).map((_, index) => (
    <IndexTable.Row id={String(index)} key={index} position={index}>
      {REVIEW_TABLE_HEADINGS.map((h) => (
        <IndexTable.Cell key={h.title}>
          <SkeletonBodyText lines={1} />
        </IndexTable.Cell>
      ))}
    </IndexTable.Row>
  ));

  const rowMarkup = reviews.map((review, index) => (
    <ReviewTableRow
      key={review.id}
      review={review}
      index={index}
      selectedResources={selectedResources}
      clickedRowId={clickedRowId}
      actionRowId={actionRowId}
      isRowActionLoading={isRowActionLoading}
      onRowClick={onRowClick}
      handleRowClick={handleRowClick}
      handleRowAction={handleRowAction}
      setDeleteTargetId={setDeleteTargetId}
      starColor={starColor}
    />
  ));

  const emptyStateMarkup = (
    <EmptyState
      heading="No reviews yet"
      action={showAddWidgetsAction ? {
        content: "Add Widgets",
        icon: PlusIcon,
        loading: addWidgetsLoading,
        onAction: onAddWidgets,
      } : undefined}
      image="/images/reviews-empty.svg"
    >
      <Text>Add review widgets to your store to start collecting reviews from customers.</Text>
    </EmptyState>
  );

  return (
    <>
      <Card padding="0">
        <IndexFilters
          queryValue={queryValue}
          queryPlaceholder="Searching in all reviews"
          onQueryChange={handleQueryChange}
          onQueryClear={handleCancelSearch}
          onClearAll={handleClearAll}
          cancelAction={{ onAction: handleCancelSearch }}
          sortSelected={sortSelected}
          onSort={handleSortChange}
          sortOptions={REVIEW_SORT_OPTIONS}
          filters={filters}
          appliedFilters={appliedFilters}
          tabs={tabs}
          selected={selected}
          onSelect={handleTabChange}
          mode={mode}
          setMode={setMode}
        />

        <IndexTable
          resourceName={{ singular: "review", plural: "reviews" }}
          itemCount={loading ? 5 : reviews.length}
          selectedItemsCount={allResourcesSelected ? "All" : selectedResources.length}
          onSelectionChange={handleSelectionChange}
          promotedBulkActions={promotedBulkActions}
          bulkActions={bulkActions}
          headings={REVIEW_TABLE_HEADINGS}
          loading={isBulkSubmitting}
          emptyState={emptyStateMarkup}
        >
          {loading ? skeletonRows : rowMarkup}
        </IndexTable>

        {!loading && totalPages > 1 && (
          <>
            <Divider />
            <Box padding="400">
              <InlineStack align="center">
                <Pagination
                  hasPrevious={page > 1}
                  onPrevious={() => updateURL("page", String(page - 1))}
                  hasNext={page < totalPages}
                  onNext={() => updateURL("page", String(page + 1))}
                  label={`Page ${page} of ${Math.max(1, totalPages)}`}
                />
              </InlineStack>
            </Box>
          </>
        )}
      </Card>

      <DeleteReviewsModal
        open={!!deleteTargetId || bulkDeletePending}
        count={deleteTargetId ? 1 : selectedResources.length}
        onConfirm={deleteTargetId ? handleConfirmDelete : handleBulkDeleteConfirm}
        onClose={() => { setDeleteTargetId(null); setBulkDeletePending(false); }}
      />
    </>
  );
}

ReviewsTable.propTypes = {
  reviews: PropTypes.array.isRequired,
  total: PropTypes.number.isRequired,
  page: PropTypes.number.isRequired,
  pageSize: PropTypes.number.isRequired,
  tabCounts: PropTypes.object,
  starColor: PropTypes.string,
  onRowClick: PropTypes.func,
  loading: PropTypes.bool,
  onAddWidgets: PropTypes.func,
  addWidgetsLoading: PropTypes.bool,
  showAddWidgetsAction: PropTypes.bool,
};
