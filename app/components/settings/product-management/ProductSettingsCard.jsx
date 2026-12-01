import SettingRow from "@/components/settings/layout/SettingRow";
import { BlockStack, Box, Button, Card, Divider, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";
import { useCallback, useEffect, useMemo, useState } from "react";

export default function ProductSettingsCard({ settings, fetcher, productId }) {
  const [form, setForm] = useState({
    status: settings.status ?? "active",
    requestsEnabled: settings.requestsEnabled ?? true,
    couponsEnabled: settings.couponsEnabled ?? false,
  });

  useEffect(() => {
    setForm({
      status: settings.status ?? "active",
      requestsEnabled: settings.requestsEnabled ?? true,
      couponsEnabled: settings.couponsEnabled ?? false,
    });
  }, [settings]);

  const isDirty = useMemo(
    () =>
      form.status !== (settings.status ?? "active") ||
      form.requestsEnabled !== (settings.requestsEnabled ?? true) ||
      form.couponsEnabled !== (settings.couponsEnabled ?? false),
    [form, settings]
  );

  const isSaving =
    fetcher.state !== "idle" && fetcher.formData?.get("intent") === "settings";

  const handleSave = useCallback(() => {
    fetcher.submit(
      {
        intent: "settings",
        productId,
        status: form.status,
        requestsEnabled: String(form.requestsEnabled),
        couponsEnabled: String(form.couponsEnabled),
      },
      { method: "POST" }
    );
  }, [fetcher, productId, form]);

  return (
    <Card padding="0">
      <BlockStack gap="0">
        <Box paddingBlock="400" paddingInline="400">
          <Text variant="headingMd" as="h2">
            Product settings
          </Text>
        </Box>
        <Divider />
        <SettingRow
          label="Reviews visible"
          description="Show this product's reviews on your storefront."
          checked={form.status === "active"}
          loading={isSaving}
          onChange={() =>
            setForm((f) => ({ ...f, status: f.status === "active" ? "inactive" : "active" }))
          }
        />
        <Divider />
        <SettingRow
          label="Review requests"
          description="Prepare this product for request-review eligibility when product-level automation is connected."
          checked={form.requestsEnabled}
          loading={isSaving}
          onChange={() => setForm((f) => ({ ...f, requestsEnabled: !f.requestsEnabled }))}
        />
        <Divider />
        <SettingRow
          label="Coupon rewards"
          description="When enabled, approving a review for this product will issue a discount code to the customer."
          checked={form.couponsEnabled}
          loading={isSaving}
          onChange={() => setForm((f) => ({ ...f, couponsEnabled: !f.couponsEnabled }))}
        />
        {isDirty && (
          <>
            <Divider />
            <Box paddingBlock="300" paddingInline="400">
              <InlineStack align="end" gap="200">
                <Button
                  onClick={() =>
                    setForm({
                      status: settings.status ?? "active",
                      requestsEnabled: settings.requestsEnabled ?? true,
                      couponsEnabled: settings.couponsEnabled ?? false,
                    })
                  }
                >
                  Discard
                </Button>
                <Button variant="primary" onClick={handleSave} loading={isSaving}>
                  Save
                </Button>
              </InlineStack>
            </Box>
          </>
        )}
      </BlockStack>
    </Card>
  );
}

ProductSettingsCard.propTypes = {
  settings: PropTypes.shape({
    status: PropTypes.string,
    requestsEnabled: PropTypes.bool,
    couponsEnabled: PropTypes.bool,
  }).isRequired,
  fetcher: PropTypes.object.isRequired,
  productId: PropTypes.string.isRequired,
};
