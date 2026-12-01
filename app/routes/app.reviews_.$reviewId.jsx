import { AppFooterHelp } from "@/components/common/AppFooterHelp";
import { ConfirmModal } from "@/components/modals";
import { UpgradeModal } from "@/components/common";
import {
  PrivateNoteCard,
  PublicReplyCard,
  RejectReasonModal,
  ReviewContentCard,
  ReviewInfoCard,
  ReviewerCard,
} from "@/components/reviews/review";
import { useReviewDetail } from "@/hooks";
import { brandingRepository } from "@/repositories/branding.repository";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { couponService } from "@/services/coupon.service";
import { getManagedPricingUrl } from "@/services/billing.service";
import { reviewService } from "@/services/review.service";
import { authenticate } from "@/shopify.server";
import { APP_PATHS, PUBLIC_PATHS } from "@/utils/constants/paths";
import { PLAN_KEYS, isPlanAtLeast } from "@/utils/constants/plans";
import { INTENT_TO_STATUS } from "@/utils/constants/reviews";
import { buildModerationActionGroup } from "@/utils/helpers/reviewDetail";
import { requirePlan } from "@/utils/server/billing-gate";
import { syncMetafieldsForProducts } from "@/utils/server/metafield-sync";
import { Banner, BlockStack, Box, Layout, List, Page } from "@shopify/polaris";
import { ChevronLeftIcon, ChevronRightIcon } from "@shopify/polaris-icons";
import { useState } from "react";
import { redirect, useLoaderData } from "react-router";

export const loader = async ({ request, params }) => {
  const { session } = await authenticate.admin(request);
  const shopDomain = session.shop;

  const [review, branding, shop] = await Promise.all([
    reviewService.getById(shopDomain, params.reviewId),
    brandingRepository.getByShop(shopDomain),
    shopSettingsRepository.getByShop(shopDomain),
  ]);

  if (!review) throw new Response("Review not found", { status: 404 });

  const { prevId, nextId } = await reviewService.getAdjacentIds(shopDomain, review.id);
  const starColor = branding?.starColor ?? null;
  const managedPricingUrl = getManagedPricingUrl(shopDomain);
  const canEdit = isPlanAtLeast(shop?.planName, PLAN_KEYS.PRO);

  return { review, shopDomain, prevId, nextId, starColor, managedPricingUrl, canEdit };
};

export const action = async ({ request, params }) => {
  const { admin, session } = await authenticate.admin(request);
  const shopDomain = session.shop;
  const reviewId = params.reviewId;

  const formData = await request.formData();
  const intent = formData.get("intent");

  if (INTENT_TO_STATUS[intent] !== undefined) {
    const newStatus = INTENT_TO_STATUS[intent];
    const reason = formData.get("reason") || null;

    const review = await reviewService.getById(shopDomain, reviewId);
    if (!review) return Response.json({ error: "Not found" }, { status: 404 });

    await reviewService.updateStatus(shopDomain, reviewId, newStatus, reason ? { reason } : {});
    await syncMetafieldsForProducts(admin, shopDomain, [review]);

    if (newStatus === "published" && review.email) {
      const shop = await shopSettingsRepository.getByShop(shopDomain);
      if (shop?.couponEnabled) {
        couponService
          .issueCoupon(admin, shopDomain, review, shop)
          .catch((err) => console.error(`[reviewDetail] coupon for ${review.id} failed:`, err.message));
      }
    }

    const newReason = (newStatus === "rejected" || newStatus === "spam") ? reason : null;
    return Response.json({ success: true, newStatus, newReason });
  }

  if (intent === "edit") {
    const shop = await shopSettingsRepository.getByShop(shopDomain);
    requirePlan(shop, PLAN_KEYS.PRO);

    const name = formData.get("name")?.trim();
    const title = formData.get("title")?.trim() || null;
    const comment = formData.get("comment")?.trim();
    const rating = parseInt(formData.get("rating"), 10);

    if (!name || !comment || !rating || rating < 1 || rating > 5) {
      return Response.json({ error: "Invalid review data" }, { status: 400 });
    }

    const review = await reviewService.getById(shopDomain, reviewId);
    if (!review) return Response.json({ error: "Not found" }, { status: 404 });

    await reviewService.updateFields(shopDomain, reviewId, { name, title, comment, rating });
    await syncMetafieldsForProducts(admin, shopDomain, [review]);
    return Response.json({ success: true });
  }

  if (intent === "public_reply") {
    const publicReply = formData.get("publicReply")?.trim() || null;
    await reviewService.updateFields(shopDomain, reviewId, { publicReply });
    return Response.json({ success: true });
  }

  if (intent === "private_note") {
    const privateNote = formData.get("privateNote")?.trim() || null;
    await reviewService.updateFields(shopDomain, reviewId, { privateNote });
    return Response.json({ success: true });
  }

  if (intent === "delete") {
    const review = await reviewService.getById(shopDomain, reviewId);
    if (review) {
      await reviewService.deleteReview(shopDomain, reviewId);
      await syncMetafieldsForProducts(admin, shopDomain, [review]);
    }
    return redirect(`${APP_PATHS.reviews}?deleted=1`);
  }

  return Response.json({ error: "Unknown intent" }, { status: 400 });
};

export default function ReviewDetailPage() {
  const { review, shopDomain, prevId, nextId, starColor, managedPricingUrl, canEdit } = useLoaderData();
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);

  const {
    publicReply, setPublicReply,
    privateNote, setPrivateNote,
    isDirtyReply, isDirtyNote,
    currentStatus,
    status, date,
    productAdminUrl, orderAdminUrl,
    reasonModal, selectedReason, reasonError,
    deleteModalOpen,
    prevLoading, nextLoading, isNavigating,
    isSubmitting, isModerationBusy, moderationError, clearModerationError,
    handleBack, handleNavPrev, handleNavNext,
    handleApprove, handleReject, handleSpam, handleArchive, handleRestore,
    handleOpenDeleteModal, handleCloseDeleteModal, handleDeleteConfirm,
    handleReasonChange, handleReasonConfirm, handleCloseReasonModal,
    handleSaveReply, handleCancelReply, handleSaveNote, handleCancelNote,
    handleCopyEmail,
    isEditing, editForm, isDirtyEdit, isEditFormValid,
    handleEditStart, handleEditCancel, handleEditChange, handleEditSave,
  } = useReviewDetail({ review, shopDomain, prevId, nextId });

  const moderationActionGroups = buildModerationActionGroup({
    status: currentStatus,
    isSubmitting,
    isDisabled: isNavigating || isModerationBusy,
    onApprove: handleApprove,
    onReject: handleReject,
    onSpam: handleSpam,
    onArchive: handleArchive,
    onRestore: handleRestore,
    onDelete: handleOpenDeleteModal,
  });

  return (
    <Page
      title={`Review by ${review.name}`}
      backAction={{ content: "Reviews", onAction: handleBack }}
      actionGroups={moderationActionGroups}
      secondaryActions={[
        {
          content: "Previous",
          icon: ChevronLeftIcon,
          onAction: handleNavPrev,
          loading: prevLoading,
          disabled: !prevId || isNavigating,
        },
        {
          content: "Next",
          icon: ChevronRightIcon,
          onAction: handleNavNext,
          loading: nextLoading,
          disabled: !nextId || isNavigating,
        },
      ]}
    >
      <Box paddingBlockEnd="400">
        <BlockStack gap="400">
          {moderationError && (
            <Banner
              title={moderationError.title}
              tone="critical"
              onDismiss={clearModerationError}
            >
              <List>
                {moderationError.errors.map((error) => (
                  <List.Item key={error}>{error}</List.Item>
                ))}
              </List>
            </Banner>
          )}
          <Layout>
          <Layout.Section>
            <BlockStack gap="400">
              <ReviewContentCard
                review={review}
                status={status}
                canEdit={canEdit}
                isEditing={isEditing}
                editForm={editForm}
                isDirtyEdit={isDirtyEdit}
                isEditFormValid={isEditFormValid}
                onEditStart={handleEditStart}
                onEditCancel={handleEditCancel}
                onEditChange={handleEditChange}
                onEditSave={handleEditSave}
                editLoading={isSubmitting("edit")}
                starColor={starColor}
                onUpgrade={() => setUpgradeModalOpen(true)}
              />
              <PublicReplyCard
                value={publicReply}
                onChange={setPublicReply}
                onSave={handleSaveReply}
                onCancel={handleCancelReply}
                loading={isSubmitting("public_reply")}
                isDirty={isDirtyReply}
              />
              <PrivateNoteCard
                value={privateNote}
                onChange={setPrivateNote}
                onSave={handleSaveNote}
                onCancel={handleCancelNote}
                loading={isSubmitting("private_note")}
                isDirty={isDirtyNote}
              />
            </BlockStack>
          </Layout.Section>

          <Layout.Section variant="oneThird">
            <BlockStack gap="400">
              <ReviewerCard review={review} onCopyEmail={handleCopyEmail} />
              <ReviewInfoCard
                review={review}
                date={date}
                productAdminUrl={productAdminUrl}
                orderAdminUrl={orderAdminUrl}
              />
            </BlockStack>
          </Layout.Section>
          </Layout>
        </BlockStack>
      </Box>

      <AppFooterHelp
        links={[
          { label: "Publishing and moderation guide", url: PUBLIC_PATHS.helpModeration },
        ]}
      />

      <ConfirmModal
        open={deleteModalOpen}
        title="Delete review"
        message="This review will be permanently deleted. This cannot be undone."
        destructive
        onConfirm={handleDeleteConfirm}
        onClose={handleCloseDeleteModal}
        loading={isSubmitting("delete")}
      />

      <RejectReasonModal
        open={reasonModal.open}
        intent={reasonModal.intent}
        selectedReason={selectedReason}
        reasonError={reasonError}
        onReasonChange={handleReasonChange}
        onConfirm={handleReasonConfirm}
        onClose={handleCloseReasonModal}
        loading={reasonModal.intent ? isSubmitting(reasonModal.intent) : false}
      />

      <UpgradeModal
        open={upgradeModalOpen}
        onClose={() => setUpgradeModalOpen(false)}
        feature="Review editing"
        primaryActionUrl={managedPricingUrl}
        primaryActionContent="Subscribe to Spark Pro"
      />
    </Page>
  );
}
