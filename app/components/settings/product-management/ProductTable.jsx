import { EmptyStateCard } from "@/components/common";
import StatusToggle from "@/components/common/StatusToggle";
import { APP_PATHS } from "@/utils/constants/paths";
import {
  PRODUCT_EMPTY_STATES,
  PRODUCT_PAGE_SIZE,
  PRODUCT_SORT_OPTIONS,
  PRODUCT_TAB_LABELS,
} from "@/utils/constants/settings";
import {
  ActionList,
  Badge,
  Banner,
  BlockStack,
  Box,
  Button,
  ChoiceList,
  IndexFilters,
  IndexFiltersMode,
  IndexTable,
  InlineStack,
  Popover,
  Spinner,
  Text,
  Thumbnail,
  Tooltip,
  useBreakpoints,
  useIndexResourceState,
  useSetIndexFiltersMode,
} from "@shopify/polaris";
import { MenuVerticalIcon, PackageIcon, SearchIcon, ToggleOffIcon, ToggleOnIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";
import { useCallback, useMemo, useState } from "react";
import { useFetcher, useNavigate, useNavigation } from "react-router";
import ProductRating from "./ProductRating";

export function ProductTable({ products, reviewCounts, productStatuses = {}, starColor, shopDomain, showBanner, onDismissBanner }) {
  const navigate = useNavigate();
  const navigation = useNavigation();
  const fetcher = useFetcher();
  const { smDown } = useBreakpoints();
  const { mode, setMode } = useSetIndexFiltersMode();

  const [selected, setSelected] = useState(0);
  const [queryValue, setQueryValue] = useState("");
  const [selectedTypes, setSelectedTypes] = useState(undefined);
  const [selectedVendors, setSelectedVendors] = useState(undefined);
  const [sortSelected, setSortSelected] = useState(["reviews desc"]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingProductId, setLoadingProductId] = useState(null);
  const [openPopoverId, setOpenPopoverId] = useState(null);

  const getCleanId = useCallback((gid) => gid.split("/").pop(), []);

  const tabs = useMemo(
    () =>
      PRODUCT_TAB_LABELS.map((content, index) => ({
        content,
        index,
        id: `${content.toLowerCase().replace(/\s+/g, "-")}-${index}`,
        isLocked: true,
        actions: [],
      })),
    []
  );

  const handleTabSelect = useCallback((index) => {
    setSelected(index);
    setCurrentPage(1);
  }, []);

  const handleTypesChange = useCallback((value) => {
    setSelectedTypes(value);
    setCurrentPage(1);
  }, []);

  const handleVendorsChange = useCallback((value) => {
    setSelectedVendors(value);
    setCurrentPage(1);
  }, []);

  const handleQueryChange = useCallback((value) => {
    setQueryValue(value);
    setCurrentPage(1);
  }, []);

  const handleTypesRemove = useCallback(() => {
    setSelectedTypes(undefined);
    setCurrentPage(1);
  }, []);

  const handleVendorsRemove = useCallback(() => {
    setSelectedVendors(undefined);
    setCurrentPage(1);
  }, []);

  const handleQueryClear = useCallback(() => {
    setQueryValue("");
    setCurrentPage(1);
  }, []);

  const handleCancelSearch = useCallback(() => {
    setQueryValue("");
    setCurrentPage(1);
    setMode(IndexFiltersMode.Default);
  }, [setMode]);

  const handleClearAll = useCallback(() => {
    setSelectedTypes(undefined);
    setSelectedVendors(undefined);
    setQueryValue("");
    setCurrentPage(1);
  }, []);

  const handleSortChange = useCallback((value) => {
    setSortSelected(value);
    setCurrentPage(1);
  }, []);

  const handleRowClick = useCallback(
    (cleanId) => {
      setLoadingProductId(cleanId);
      navigate(APP_PATHS.settingsProductDetail(cleanId));
    },
    [navigate]
  );

  const handleToggleStatus = useCallback(
    (productId, currentStatus) => {
      fetcher.submit(
        { productId, status: currentStatus === "inactive" ? "active" : "inactive" },
        { method: "POST" }
      );
    },
    [fetcher]
  );

  const { typeOptions, vendorOptions } = useMemo(() => {
    const types = [...new Set(products.map((p) => p.productType).filter(Boolean))];
    const vendors = [...new Set(products.map((p) => p.vendor).filter(Boolean))];
    return {
      typeOptions: types.map((t) => ({ label: t, value: t })),
      vendorOptions: vendors.map((v) => ({ label: v, value: v })),
    };
  }, [products]);

  const filters = [
    ...(typeOptions.length > 0
      ? [
        {
          key: "types",
          label: "Product Type",
          shortcut: true,
          filter: (
            <ChoiceList
              title="Product Type"
              titleHidden
              choices={typeOptions}
              selected={selectedTypes || []}
              onChange={handleTypesChange}
              allowMultiple
            />
          ),
        },
      ]
      : []),
    ...(vendorOptions.length > 0
      ? [
        {
          key: "vendors",
          label: "Vendor",
          shortcut: true,
          filter: (
            <ChoiceList
              title="Vendor"
              titleHidden
              choices={vendorOptions}
              selected={selectedVendors || []}
              onChange={handleVendorsChange}
              allowMultiple
            />
          ),
        },
      ]
      : []),
  ];

  const appliedFilters = [
    ...(selectedTypes && selectedTypes.length > 0
      ? [
        {
          key: "types",
          label: selectedTypes.map((v) => `Type: ${v}`).join(", "),
          onRemove: handleTypesRemove,
        },
      ]
      : []),
    ...(selectedVendors && selectedVendors.length > 0
      ? [
        {
          key: "vendors",
          label: selectedVendors.map((v) => `Vendor: ${v}`).join(", "),
          onRemove: handleVendorsRemove,
        },
      ]
      : []),
  ];

  const processedProducts = useMemo(() => {
    const query = queryValue.trim().toLowerCase();
    const [sortKey, sortDir] = sortSelected[0].split(" ");
    const dir = sortDir === "desc" ? -1 : 1;

    const filtered = products.filter((p) => {
      const id = getCleanId(p.id);
      const dbStatus = productStatuses[id] ?? "active";

      if (selected === 1 && dbStatus !== "active") return false;
      if (selected === 2 && dbStatus !== "inactive") return false;
      if (selected === 3 && !reviewCounts[getCleanId(p.id)]?.count) return false;
      if (selected === 4 && reviewCounts[getCleanId(p.id)]?.count) return false;

      if (query && !p.title.toLowerCase().includes(query)) return false;
      if (selectedTypes && selectedTypes.length > 0 && !selectedTypes.includes(p.productType)) return false;
      if (selectedVendors && selectedVendors.length > 0 && !selectedVendors.includes(p.vendor)) return false;
      return true;
    });

    return [...filtered].sort((a, b) => {
      const aStats = reviewCounts[getCleanId(a.id)];
      const bStats = reviewCounts[getCleanId(b.id)];
      switch (sortKey) {
        case "reviews":
          return dir * ((aStats?.count || 0) - (bStats?.count || 0));
        case "rating":
          return dir * ((aStats?.avg || 0) - (bStats?.avg || 0));
        case "title":
          return dir * a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });
  }, [products, selected, queryValue, selectedTypes, selectedVendors, sortSelected, reviewCounts, getCleanId, productStatuses]);

  const { selectedResources, allResourcesSelected, handleSelectionChange } = useIndexResourceState(
    processedProducts,
    { resourceIDResolver: (p) => p.id }
  );

  const handleBulkStatus = useCallback(
    (status) => {
      const fd = new FormData();
      fd.append("intent", "bulk_status");
      selectedResources.forEach((id) => fd.append("productIds", id.split("/").pop()));
      fd.append("status", status);
      fetcher.submit(fd, { method: "POST" });
      handleSelectionChange("all", false);
    },
    [fetcher, selectedResources, handleSelectionChange]
  );

  const bulkActions = [
    { content: "Set Active", onAction: () => handleBulkStatus("active") },
    { content: "Set Inactive", destructive: true, onAction: () => handleBulkStatus("inactive") },
  ];

  const totalPages = Math.ceil(processedProducts.length / PRODUCT_PAGE_SIZE);
  const paginatedProducts = processedProducts.slice(
    (currentPage - 1) * PRODUCT_PAGE_SIZE,
    currentPage * PRODUCT_PAGE_SIZE
  );

  const emptyState = (() => {
    if (products.length === 0) return { ...PRODUCT_EMPTY_STATES.noProducts, icon: PackageIcon };
    if (processedProducts.length === 0) {
      if (queryValue || selectedTypes?.length || selectedVendors?.length)
        return { ...PRODUCT_EMPTY_STATES.noMatch, icon: SearchIcon };
      if (selected === 1) return { ...PRODUCT_EMPTY_STATES.noActive, icon: ToggleOnIcon };
      if (selected === 2) return { ...PRODUCT_EMPTY_STATES.noInactive, icon: ToggleOffIcon };
      if (selected === 3) return { ...PRODUCT_EMPTY_STATES.noHasReviews, icon: SearchIcon };
      if (selected === 4) return { ...PRODUCT_EMPTY_STATES.noNoReviews, icon: PackageIcon };
    }
    return null;
  })();

  const rowMarkup = paginatedProducts.map((product, index) => {
    const cleanId = getCleanId(product.id);
    const stats = reviewCounts[cleanId];
    const dbStatus = productStatuses[cleanId] ?? "active";
    const isInactive = dbStatus === "inactive";
    const isRowLoading = loadingProductId === cleanId && navigation.state === "loading";
    const isToggleLoading =
      fetcher.state !== "idle" && fetcher.formData?.get("productId") === cleanId;

    return (
      <IndexTable.Row
        id={product.id}
        key={product.id}
        position={index}
        selected={selectedResources.includes(product.id)}
        onClick={() => handleRowClick(cleanId)}
        style={{ cursor: "pointer" }}
      >
        <IndexTable.Cell>
          <InlineStack gap="300" blockAlign="center" wrap={false}>
            <Thumbnail
              source={product.featuredImage?.url || ""}
              alt={product.title}
              size="small"
            />
            <InlineStack gap="200" blockAlign="center">
              <Text variant="bodyMd" fontWeight="semibold">
                {product.title}
              </Text>
              {isRowLoading && <Spinner size="small" />}
            </InlineStack>
          </InlineStack>
        </IndexTable.Cell>

        <IndexTable.Cell>
          {stats ? (
            <Badge tone="success">{stats.count} Reviews</Badge>
          ) : (
            <Badge tone="new">No Reviews</Badge>
          )}
        </IndexTable.Cell>

        <IndexTable.Cell>
          <InlineStack gap="150" blockAlign="center">
            <ProductRating avg={stats?.avg} starColor={starColor} />
            {stats?.avg ? (
              <Text variant="bodySm" tone="subdued">
                {parseFloat(stats.avg).toFixed(1)}
              </Text>
            ) : null}
          </InlineStack>
        </IndexTable.Cell>

        <IndexTable.Cell>
          <Badge tone={isInactive ? "critical" : "success"}>
            {isInactive ? "Inactive" : "Active"}
          </Badge>
        </IndexTable.Cell>

        <IndexTable.Cell flush>
          {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
          <div onClick={(e) => e.stopPropagation()} style={{ paddingInlineEnd: "12px" }}>
            <InlineStack gap="150" blockAlign="center" align="end" wrap={false}>
              {isToggleLoading ? (
                <Spinner size="small" />
              ) : (
                <Tooltip
                  content={
                    isInactive
                      ? "Inactive — reviews hidden from storefront. Toggle to activate."
                      : "Active — reviews visible on storefront. Toggle to deactivate."
                  }
                >
                  <StatusToggle
                    checked={!isInactive}
                    loading={isToggleLoading}
                    onChange={() => handleToggleStatus(cleanId, dbStatus)}
                  />
                </Tooltip>
              )}
              <Popover
                active={openPopoverId === cleanId}
                activator={
                  <Button
                    icon={MenuVerticalIcon}
                    variant="tertiary"
                    size="slim"
                    onClick={() => setOpenPopoverId(openPopoverId === cleanId ? null : cleanId)}
                    accessibilityLabel="More actions"
                  />
                }
                onClose={() => setOpenPopoverId(null)}
                preferredAlignment="right"
              >
                <ActionList
                  actionRole="menuitem"
                  items={[
                    {
                      content: "View Details",
                      onAction: () => {
                        setOpenPopoverId(null);
                        handleRowClick(cleanId);
                      },
                    },
                    {
                      content: "View in Admin",
                      external: true,
                      url: `https://${shopDomain}/admin/products/${cleanId}`,
                      onAction: () => setOpenPopoverId(null),
                    },
                  ]}
                />
              </Popover>
            </InlineStack>
          </div>
        </IndexTable.Cell>
      </IndexTable.Row>
    );
  });

  const paginationProps =
    totalPages > 1
      ? {
        hasPrevious: currentPage > 1,
        onPrevious: () => setCurrentPage((p) => p - 1),
        hasNext: currentPage < totalPages,
        onNext: () => setCurrentPage((p) => p + 1),
        label: `${(currentPage - 1) * PRODUCT_PAGE_SIZE + 1}-${Math.min(
          currentPage * PRODUCT_PAGE_SIZE,
          processedProducts.length
        )} of ${processedProducts.length}`,
      }
      : undefined;

  return (
    <Box>
      {showBanner && (
        <Box paddingBlockEnd="400">
          <Banner title="Active and Inactive products" tone="info" onDismiss={onDismissBanner}>
            <BlockStack gap={"100"}>
              <Text as="p">
                <strong>Active</strong> products display their reviews on the storefront.{" "}
              </Text>
              <Text as="p">
                <strong>Inactive</strong> products have reviews hidden - no data is deleted and you
                can reactivate at any time. Use the toggle in each row or select multiple products for
                bulk changes.
              </Text>
            </BlockStack>
          </Banner>
        </Box>
      )}
      <IndexFilters
        sortOptions={PRODUCT_SORT_OPTIONS}
        sortSelected={sortSelected}
        queryValue={queryValue}
        queryPlaceholder="Search products"
        onQueryChange={handleQueryChange}
        onQueryClear={handleQueryClear}
        onSort={handleSortChange}
        cancelAction={{ onAction: handleCancelSearch, disabled: false, loading: false }}
        tabs={tabs}
        selected={selected}
        onSelect={handleTabSelect}
        filters={filters}
        appliedFilters={appliedFilters}
        onClearAll={handleClearAll}
        mode={mode}
        setMode={setMode}
        canCreateNewView={false}
      />
      {emptyState ? (
        <EmptyStateCard
          heading={emptyState.heading}
          description={emptyState.description}
          icon={emptyState.icon}
        />
      ) : (
        <IndexTable
          condensed={smDown}
          resourceName={{ singular: "product", plural: "products" }}
          itemCount={processedProducts.length}
            selectable
            selectedItemsCount={allResourcesSelected ? "All" : selectedResources.length}
            onSelectionChange={handleSelectionChange}
            bulkActions={bulkActions}
            headings={[
              { title: "Product" },
              { title: "Reviews" },
              { title: "Avg Rating" },
              { title: "Status" },
              { title: "Actions", alignment: "end" },
            ]}
            pagination={paginationProps}
        >
          {rowMarkup}
        </IndexTable>
      )}
    </Box>
  );
}

ProductTable.propTypes = {
  products: PropTypes.arrayOf(PropTypes.object).isRequired,
  reviewCounts: PropTypes.objectOf(
    PropTypes.shape({
      count: PropTypes.number,
      avg: PropTypes.number,
    })
  ),
  productStatuses: PropTypes.objectOf(PropTypes.string),
  starColor: PropTypes.string.isRequired,
  shopDomain: PropTypes.string.isRequired,
  showBanner: PropTypes.bool,
  onDismissBanner: PropTypes.func,
};
