import { ConfirmModal } from "@/components/modals/ConfirmModal";
import EditReviewModal from "@/components/settings/product-management/EditReviewModal";
import ProductDetailHeader from "@/components/settings/product-management/ProductDetailHeader";
import ProductInfoGrid from "@/components/settings/product-management/ProductInfoGrid";
import ProductReviewsCard from "@/components/settings/product-management/ProductReviewsCard";
import ProductSettingsCard from "@/components/settings/product-management/ProductSettingsCard";
import { registerReviewMetafieldDefinition, setProductReviewMetafield } from "@/graphql/mutations/metafield.server";
import { fetchProductById } from "@/graphql/queries/products.server";
import { brandingRepository } from "@/repositories/branding.repository";
import { productManagementRepository } from "@/repositories/product-management.repository";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { productService } from "@/services/product.service";
import { reviewService } from "@/services/review.service";
import { authenticate } from "@/shopify.server";
import { BRANDING_DEFAULTS } from "@/utils/constants/branding";
import { APP_PATHS } from "@/utils/constants/paths";
import { PLAN_KEYS, isPlanAtLeast } from "@/utils/constants/plans";
import { REVIEW_STATUS_CYCLE } from "@/utils/constants/reviews";
import { requirePlan } from "@/utils/server/billing-gate";
import { syncMetafieldsForProducts } from "@/utils/server/metafield-sync";
import { BlockStack, Box, Layout, Modal, Page, Text } from "@shopify/polaris";
import { useCallback, useState } from "react";
import { useFetcher, useLoaderData, useNavigate, useParams, useRouteLoaderData } from "react-router";

const PRODUCT_STATUSES = new Set(["active", "inactive"]);

export const loader = async ({ request, params }) => {
  const { admin, session } = await authenticate.admin(request);
  const shop = session.shop;
  const gid = `gid://shopify/Product/${params.productId}`;

  const [product, reviews, productSettings, branding] = await Promise.all([
    fetchProductById(admin, gid),
    productService.getProductReviews(shop, params.productId),
    productManagementRepository.getProductSettings(shop, params.productId),
    brandingRepository.getByShop(shop),
  ]);

  return {
    product,
    reviews,
    productSettings: productSettings ?? { status: "active", requestsEnabled: true, couponsEnabled: false },
    starColor: branding?.starColor ?? BRANDING_DEFAULTS.starColor,
    shopDomain: shop,
  };
};

export const action = async ({ request }) => {
  const { admin, session } = await authenticate.admin(request);
  const shop = session.shop;
  const formData = await request.formData();
  const intent = formData.get("intent");
  const reviewId = formData.get("reviewId");

  if (intent === "delete") {
    const review = await reviewService.getById(shop, reviewId);
    if (!review) return Response.json({ error: "Review not found" }, { status: 404 });

    await reviewService.deleteReview(shop, reviewId);
    await syncMetafieldsForProducts(admin, shop, [review]);
    return Response.json({ success: true });
  }

  if (intent === "edit") {
    const shopData = await shopSettingsRepository.getByShop(shop);
    requirePlan(shopData, PLAN_KEYS.PRO);

    const review = await reviewService.getById(shop, reviewId);
    if (!review) return Response.json({ error: "Review not found" }, { status: 404 });

    await reviewService.updateFields(shop, reviewId, {
      title: formData.get("title") || null,
      comment: formData.get("comment") || null,
      url: formData.get("url") || null,
      reason: formData.get("reason") || null,
    });
    await syncMetafieldsForProducts(admin, shop, [review]);
    return Response.json({ success: true });
  }

  if (intent === "toggle") {
    const review = await reviewService.getById(shop, reviewId);
    if (!review) return Response.json({ error: "Review not found" }, { status: 404 });

    const current = formData.get("currentStatus");
    const newStatus = REVIEW_STATUS_CYCLE[current] ?? "published";
    await reviewService.updateStatus(shop, reviewId, newStatus);
    await syncMetafieldsForProducts(admin, shop, [review]);
    return Response.json({ success: true, newStatus });
  }

  if (intent === "settings") {
    const productId = formData.get("productId");
    const status = formData.get("status");
    const requestsEnabled = formData.get("requestsEnabled") === "true";
    const couponsEnabled = formData.get("couponsEnabled") === "true";

    if (!productId) return Response.json({ error: "Missing productId" }, { status: 400 });
    if (!PRODUCT_STATUSES.has(status)) {
      return Response.json({ error: "Invalid product status" }, { status: 400 });
    }

    await productManagementRepository.upsertProductSettings(shop, productId, {
      status,
      requestsEnabled,
      couponsEnabled,
    });
    await registerReviewMetafieldDefinition(admin);
    await setProductReviewMetafield(admin, `gid://shopify/Product/${productId}`, status);

    return Response.json({ success: true });
  }

  return Response.json({ error: "Unknown intent" }, { status: 400 });
};

export default function ProductDetailPage() {
  const { product, reviews, productSettings, starColor, shopDomain } = useLoaderData();
  const { planName } = useRouteLoaderData("routes/app");
  const canEdit = isPlanAtLeast(planName, PLAN_KEYS.PRO);
  const { productId } = useParams();
  const navigate = useNavigate();
  const fetcher = useFetcher();

  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", comment: "", url: "", reason: "" });

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : null;

  const handleToggle = useCallback(
    (review) => {
      const fd = new FormData();
      fd.append("intent", "toggle");
      fd.append("reviewId", review.id);
      fd.append("currentStatus", review.status);
      fetcher.submit(fd, { method: "POST" });
    },
    [fetcher]
  );

  const handleEditOpen = useCallback((review) => {
    if (!canEdit) {
      setUpgradeModalOpen(true);
      return;
    }
    setEditingReview(review);
    setEditForm({
      title: review.title || "",
      comment: review.comment || "",
      url: review.url || "",
      reason: review.reason || "",
    });
    setEditModalOpen(true);
  }, [canEdit]);

  const handleEditChange = useCallback((key, value) => {
    setEditForm((f) => ({ ...f, [key]: value }));
  }, []);

  const handleEditSubmit = useCallback(() => {
    if (!editingReview) return;
    const fd = new FormData();
    fd.append("intent", "edit");
    fd.append("reviewId", editingReview.id);
    Object.entries(editForm).forEach(([k, v]) => fd.append(k, v));
    fetcher.submit(fd, { method: "POST" });
    setEditModalOpen(false);
  }, [editingReview, editForm, fetcher]);

  const handleDeleteConfirm = useCallback(() => {
    if (!confirmDeleteId) return;
    const fd = new FormData();
    fd.append("intent", "delete");
    fd.append("reviewId", confirmDeleteId);
    fetcher.submit(fd, { method: "POST" });
    setConfirmDeleteId(null);
  }, [confirmDeleteId, fetcher]);

  if (!product) {
    return (
      <Page
        title="Product"
        backAction={{ content: "Back", onAction: () => navigate(APP_PATHS.settingsProductManagement) }}
      >
        <Text>This product could not be found in your store.</Text>
      </Page>
    );
  }

  return (
    <Page
      title={product.title}
      backAction={{ content: "Back", onAction: () => navigate(APP_PATHS.settingsProductManagement) }}
      secondaryActions={[
        {
          content: "View in Shopify",
          url: `https://${shopDomain}/admin/products/${productId}`,
          external: true,
        },
      ]}
      fullWidth
    >
      <BlockStack gap="500">
        <ProductDetailHeader
          product={product}
          reviewCount={reviews.length}
          avgRating={avgRating}
          starColor={starColor}
        />
        <Layout>
          <Layout.Section>
            <BlockStack gap="400">
              <ProductReviewsCard
                reviews={reviews}
                starColor={starColor}
                onEdit={handleEditOpen}
                onDelete={(id) => setConfirmDeleteId(id)}
                onToggle={handleToggle}
                fetcher={fetcher}
              />
            </BlockStack>
          </Layout.Section>
          <Layout.Section variant="oneThird">
            <BlockStack gap="400">
              <ProductSettingsCard
                settings={productSettings}
                fetcher={fetcher}
                productId={productId}
              />
              <ProductInfoGrid product={product} />
            </BlockStack>
          </Layout.Section>
        </Layout>
        <Box paddingBlockEnd="800" />
      </BlockStack>

      <EditReviewModal
        open={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        editForm={editForm}
        onChange={handleEditChange}
        onSubmit={handleEditSubmit}
        loading={fetcher.state === "submitting" && fetcher.formData?.get("intent") === "edit"}
      />

      <ConfirmModal
        open={!!confirmDeleteId}
        title="Delete review"
        message="This review will be permanently deleted and cannot be recovered."
        destructive
        onConfirm={handleDeleteConfirm}
        onClose={() => setConfirmDeleteId(null)}
      />

      <Modal
        open={upgradeModalOpen}
        onClose={() => setUpgradeModalOpen(false)}
        title="Spark Pro required"
        primaryAction={{ content: "View plans", url: APP_PATHS.plans }}
        secondaryActions={[{ content: "Cancel", onAction: () => setUpgradeModalOpen(false) }]}
      >
        <Modal.Section>
          <Text>Editing reviews is available on Spark Pro. Upgrade to unlock this feature.</Text>
        </Modal.Section>
      </Modal>
    </Page>
  );
}
