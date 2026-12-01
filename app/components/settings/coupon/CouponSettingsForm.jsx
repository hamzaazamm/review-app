import SettingRow from "@/components/settings/layout/SettingRow";
import { COUPON_DISCOUNT_MAX, COUPON_DISCOUNT_MIN, COUPON_PREFIX_MAX_LENGTH } from "@/utils/constants/coupon";
import { clampDiscount, clampMinOrder, formatCouponPrefix } from "@/utils/helpers/coupon";
import {
  BlockStack,
  Box,
  Button,
  Card,
  Divider,
  InlineStack,
  Text,
  TextField,
} from "@shopify/polaris";
import PropTypes from "prop-types";

export default function CouponSettingsForm({ form, onChange, onSave, onDiscard, saving, isDirty }) {
  const disabled = !form.couponEnabled;

  return (
    <Card padding="0">
      <SettingRow
        label="Enable coupon rewards"
        description="Automatically send a discount code to customers when their review is approved."
        checked={form.couponEnabled}
        onChange={() => onChange("couponEnabled", !form.couponEnabled)}
      />

      <Divider />
      <Box padding="400">
        <BlockStack gap="400">
          <InlineStack gap="400" wrap={false} blockAlign="start">
            <div style={{ flex: 1 }}>
              <TextField
                label="Discount percentage"
                type="number"
                value={String(form.couponDiscount)}
                onChange={(v) => onChange("couponDiscount", clampDiscount(v))}
                min={COUPON_DISCOUNT_MIN}
                max={COUPON_DISCOUNT_MAX}
                suffix="%"
                autoComplete="off"
                helpText={`${COUPON_DISCOUNT_MIN}–${COUPON_DISCOUNT_MAX}%`}
                disabled={disabled}
              />
            </div>
            <div style={{ flex: 1 }}>
              <TextField
                label="Code prefix"
                value={form.couponPrefix}
                onChange={(v) => onChange("couponPrefix", formatCouponPrefix(v))}
                placeholder="e.g. THANKS"
                autoComplete="off"
                helpText={`Optional — max ${COUPON_PREFIX_MAX_LENGTH} chars`}
                disabled={disabled}
              />
            </div>
          </InlineStack>

          <TextField
            label="Minimum order value"
            type="number"
            value={String(form.couponMinOrder)}
            onChange={(v) => onChange("couponMinOrder", clampMinOrder(v))}
            min={0}
            prefix="$"
            autoComplete="off"
            helpText="Set to 0 for no minimum order requirement"
            disabled={disabled}
          />

          <Box
            padding="300"
            borderWidth="025"
            borderColor="border"
            borderRadius="200"
            background="bg-surface-secondary"
          >
            <BlockStack gap="050">
              <Text variant="bodySm" fontWeight="semibold">Code preview</Text>
              <Text variant="bodySm" tone="subdued">
                {disabled
                  ? "Enable coupon rewards to start issuing discount codes."
                  : <>
                    Customers receive a <strong>{form.couponDiscount}% off</strong> code
                    {form.couponMinOrder > 0 ? ` on orders over $${form.couponMinOrder}` : ""}.
                    {" "}Example: <strong>{form.couponPrefix || "THANKS"}-A1B2C3D4</strong>
                  </>
                }
              </Text>
            </BlockStack>
          </Box>
        </BlockStack>
      </Box>

      <Divider />

      <Box padding="400">
        <InlineStack align="end" gap="200">
          <Button onClick={onDiscard} disabled={!isDirty}>Discard</Button>
          <Button variant="primary" onClick={onSave} loading={saving} disabled={!isDirty}>
            Save
          </Button>
        </InlineStack>
      </Box>
    </Card>
  );
}

CouponSettingsForm.propTypes = {
  form: PropTypes.shape({
    couponEnabled: PropTypes.bool.isRequired,
    couponDiscount: PropTypes.number.isRequired,
    couponPrefix: PropTypes.string.isRequired,
    couponMinOrder: PropTypes.number.isRequired,
  }).isRequired,
  onChange: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  onDiscard: PropTypes.func.isRequired,
  saving: PropTypes.bool,
  isDirty: PropTypes.bool,
};
