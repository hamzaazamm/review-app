import { FormSaveBar } from "@/components/common";
import { AppFooterHelp } from "@/components/common/AppFooterHelp";
import CouponHistoryCard from "@/components/settings/coupon/CouponHistoryCard";
import CouponSettingsForm from "@/components/settings/coupon/CouponSettingsForm";
import CouponSummaryCard from "@/components/settings/coupon/CouponSummaryCard";
import { useCouponSettings } from "@/hooks/useCouponSettings";
import { usePersistedBanner } from "@/hooks/usePersistedBanner";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { couponService } from "@/services/coupon.service";
import { authenticate } from "@/shopify.server";
import { PUBLIC_PATHS } from "@/utils/constants/paths";
import { PLAN_KEYS } from "@/utils/constants/plans";
import { requirePlan } from "@/utils/server/billing-gate";
import { Banner, BlockStack, Layout, Page, Text } from "@shopify/polaris";
import { useLoaderData } from "react-router";

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const shopDomain = session.shop;
  const shop = await shopSettingsRepository.getByShop(shopDomain);
  requirePlan(shop, PLAN_KEYS.PRO);

  const { coupons, total } = await couponService.getCouponsForShop(shopDomain, 1, 10);

  const couponsWithLabel = coupons.map((c) => ({
    ...c,
    discountLabel: `${shop.couponDiscount ?? 10}% off`,
    createdAt: c.createdAt.toISOString(),
    usedAt: c.usedAt?.toISOString() ?? null,
  }));

  return {
    settings: {
      couponEnabled: shop?.couponEnabled ?? false,
      couponDiscount: shop?.couponDiscount ?? 10,
      couponPrefix: shop?.couponPrefix ?? "",
      couponMinOrder: shop?.couponMinOrder ?? 0,
    },
    coupons: couponsWithLabel,
    totalIssued: total,
  };
};

export const action = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const formData = await request.formData();

  if (formData.get("intent") === "save") {
    const couponEnabled = formData.get("couponEnabled") === "true";
    const couponDiscount = Math.min(100, Math.max(1, parseInt(formData.get("couponDiscount") || "10", 10)));
    const couponPrefix =
      (formData.get("couponPrefix") || "")
        .trim()
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, "")
        .substring(0, 8) || null;
    const couponMinOrder = Math.max(0, parseInt(formData.get("couponMinOrder") || "0", 10));

    await shopSettingsRepository.update(session.shop, {
      couponEnabled,
      couponDiscount,
      couponPrefix,
      couponMinOrder,
    });

    return Response.json({ success: true });
  }

  return Response.json({ error: "Unknown intent" }, { status: 400 });
};

export default function CouponSettingsPage() {
  const { settings, coupons, totalIssued } = useLoaderData();
  const [showBanner, setShowBanner] = usePersistedBanner("spark_banner_coupon");
  const { form, handleChange, handleSave, handleDiscard, isSaving, isDirty } = useCouponSettings(settings);

  return (
    <Page
      title="Coupon Rewards"
      fullWidth
      secondaryActions={[{
        content: showBanner ? "Hide help" : "Show help",
        onAction: () => setShowBanner((p) => !p),
      }]}
    >
      <FormSaveBar
        id="coupon-save-bar"
        open={isDirty}
        saving={isSaving}
        onSave={handleSave}
        onDiscard={handleDiscard}
      />

      <Layout>
        <Layout.Section>
          <BlockStack gap="400">
            {showBanner && (
              <Banner
                title="How coupon rewards work"
                tone="info"
                onDismiss={() => setShowBanner(false)}
              >
                <Text as="p" variant="bodySm">
                  When you approve a customer review, a unique discount code is automatically
                  created in your Shopify store and emailed to the reviewer. Each code is
                  single-use and tied to one review. You can also disable rewards per product
                  from the Product Management page.
                </Text>
              </Banner>
            )}
            <CouponSettingsForm
              form={form}
              onChange={handleChange}
              onSave={handleSave}
              onDiscard={handleDiscard}
              saving={isSaving}
              isDirty={isDirty}
            />
            <CouponHistoryCard coupons={coupons} total={totalIssued} />
          </BlockStack>
          <AppFooterHelp
            links={[
              { label: "Learn more about coupon rewards", url: PUBLIC_PATHS.helpCouponRewards },
            ]}
          />
        </Layout.Section>

        <Layout.Section variant="oneThird">
          <CouponSummaryCard form={form} totalIssued={totalIssued} />
        </Layout.Section>
      </Layout>
    </Page>
  );
}
