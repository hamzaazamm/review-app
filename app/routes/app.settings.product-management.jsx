import { AppFooterHelp } from "@/components/common/AppFooterHelp";
import { ProductTable } from "@/components/settings/product-management/ProductTable";
import { registerReviewMetafieldDefinition, setProductReviewMetafield } from "@/graphql/mutations/metafield.server";
import { fetchAllProducts } from "@/graphql/queries/products.server";
import { usePersistedBanner } from "@/hooks/usePersistedBanner";
import { brandingRepository } from "@/repositories/branding.repository";
import { productManagementRepository } from "@/repositories/product-management.repository";
import { productService } from "@/services/product.service";
import { authenticate } from "@/shopify.server";
import { BRANDING_DEFAULTS } from "@/utils/constants/branding";
import { PUBLIC_PATHS } from "@/utils/constants/paths";
import { Page } from "@shopify/polaris";
import { useCallback } from "react";
import { useLoaderData } from "react-router";

const PRODUCT_STATUSES = new Set(["active", "inactive"]);

export const loader = async ({ request }) => {
  const { admin, session } = await authenticate.admin(request);
  const shop = session.shop;

  const products = await fetchAllProducts(admin);
  const productIds = products.map((p) => p.id.split("/").pop());

  const [reviewCounts, settingsRecords, branding] = await Promise.all([
    productService.getReviewCounts(shop, productIds),
    productManagementRepository.getProductSettingsByShop(shop),
    brandingRepository.getByShop(shop),
  ]);

  const productStatuses = Object.fromEntries(
    settingsRecords.map((s) => [s.productId, s.status])
  );

  const activeCount = productIds.filter(
    (id) => (productStatuses[id] ?? "active") === "active"
  ).length;

  const inactiveCount = productIds.filter(
    (id) => productStatuses[id] === "inactive"
  ).length;

  return {
    products,
    reviewCounts,
    productStatuses,
    activeCount,
    inactiveCount,
    starColor: branding?.starColor ?? BRANDING_DEFAULTS.starColor,
    shopDomain: shop,
  };
};

export const action = async ({ request }) => {
  const { admin, session } = await authenticate.admin(request);
  const shop = session.shop;

  const formData = await request.formData();
  const intent = formData.get("intent");

  if (intent === "bulk_status") {
    const productIds = formData.getAll("productIds");
    const status = formData.get("status");

    if (!productIds.length || !PRODUCT_STATUSES.has(status)) {
      return Response.json({ error: "Missing fields" }, { status: 400 });
    }

    await registerReviewMetafieldDefinition(admin);
    await Promise.all(
      productIds.map(async (id) => {
        await productManagementRepository.upsertProductStatus(shop, id, status);
        await setProductReviewMetafield(admin, `gid://shopify/Product/${id}`, status);
      })
    );

    return Response.json({ ok: true });
  }

  const productId = formData.get("productId");
  const status = formData.get("status");

  if (!productId || !PRODUCT_STATUSES.has(status)) {
    return Response.json({ error: "Missing fields" }, { status: 400 });
  }

  await registerReviewMetafieldDefinition(admin);
  await productManagementRepository.upsertProductStatus(shop, productId, status);
  await setProductReviewMetafield(admin, `gid://shopify/Product/${productId}`, status);

  return Response.json({ ok: true });
};

export default function ProductManagement() {
  const { products, reviewCounts, productStatuses, starColor, shopDomain } = useLoaderData();
  const [showBanner, setShowBanner] = usePersistedBanner("spark_banner_product_management");
  const toggleBanner = useCallback(() => setShowBanner((v) => !v), [setShowBanner]);

  return (
    <Page
      title="Product Management"
      fullWidth
      secondaryActions={[
        { content: showBanner ? "Hide help" : "Show help", onAction: toggleBanner },
      ]}
    >
      <ProductTable
        products={products}
        reviewCounts={reviewCounts}
        productStatuses={productStatuses}
        starColor={starColor}
        shopDomain={shopDomain}
        showBanner={showBanner}
        onDismissBanner={() => setShowBanner(false)}
      />
      <AppFooterHelp
        links={[
          { label: "Learn more about Product Management", url: PUBLIC_PATHS.helpProductManagement },
        ]}
      />
    </Page>
  );
}
