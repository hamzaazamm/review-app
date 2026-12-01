import { StarRating } from "@/components/common";
import { Badge, BlockStack, Box, Card, Divider, InlineGrid, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function BrandingPreview({ form }) {
  const previewStyle = {
    color: form.textColor,
    backgroundColor: form.bgColor,
    border: `1px solid ${form.borderColor}`,
    borderRadius: Number(form.borderRadius) || 0,
  };
  const radius = Number(form.borderRadius) || 0;

  return (
    <Card padding="0">
      <BlockStack gap="200">
        <Box paddingBlockStart="400" paddingInline="400">
          <BlockStack gap="100">
            <Text variant="headingMd" as="h2">Live preview</Text>
            <Text tone="subdued" variant="bodySm">
              Preview uses unsaved values so you can check the style before saving.
            </Text>
          </BlockStack>
        </Box>
        <Divider />
        <Box padding="400">
          <div
            style={{
              borderRadius: Math.max(radius + 8, 12),
              background: `linear-gradient(135deg, ${form.bgColor} 0%, #f6f8f7 100%)`,
              border: `1px solid ${form.borderColor}`,
              padding: 18,
            }}
          >
            <BlockStack gap="400">
              <InlineGrid columns={{ xs: 1, md: 2 }} gap="400">
                <div
                  style={{
                    ...previewStyle,
                    minHeight: 250,
                    padding: 18,
                    boxShadow: "0 18px 36px rgba(15, 23, 42, 0.08)",
                  }}
                >
                  <BlockStack gap="400">
                    <InlineStack align="space-between" blockAlign="start" gap="300" wrap={false}>
                      <BlockStack gap="100">
                        <Text as="p" variant="headingMd" fontWeight="bold">
                          Customer Reviews
                        </Text>
                        <Text as="p" variant="bodySm" tone="subdued">
                          Product review card
                        </Text>
                      </BlockStack>
                      <Badge tone="success">Verified</Badge>
                    </InlineStack>
                    <BlockStack gap="200">
                      <StarRating rating={5} color={form.starColor} />
                      <Text as="p" variant="headingSm" fontWeight="semibold">
                        Excellent product quality
                      </Text>
                      <Text as="p" variant="bodySm">
                        The fabric feels premium, the fit is accurate, and the delivery was faster than expected.
                      </Text>
                      <InlineStack gap="200" blockAlign="center">
                        <div
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: 999,
                            background: form.primaryColor,
                            color: "#ffffff",
                            display: "grid",
                            placeItems: "center",
                            fontWeight: 800,
                            fontSize: 12,
                          }}
                        >
                          AA
                        </div>
                        <BlockStack gap="050">
                          <Text as="span" variant="bodySm" fontWeight="semibold">
                            Ali A.
                          </Text>
                          <Text as="span" variant="bodySm" tone="subdued">
                            Verified buyer
                          </Text>
                        </BlockStack>
                      </InlineStack>
                    </BlockStack>
                  </BlockStack>
                </div>

                <BlockStack gap="300">
                  <div
                    style={{
                      ...previewStyle,
                      padding: 18,
                      boxShadow: "0 12px 28px rgba(15, 23, 42, 0.06)",
                    }}
                  >
                    <InlineStack align="space-between" blockAlign="center" gap="300" wrap={false}>
                      <BlockStack gap="050">
                        <Text as="p" variant="heading2xl" fontWeight="bold">
                          4.8
                        </Text>
                        <Text as="p" variant="bodySm" tone="subdued">
                          Based on 124 reviews
                        </Text>
                      </BlockStack>
                      <StarRating rating={5} color={form.starColor} />
                    </InlineStack>
                  </div>

                  <div
                    style={{
                      ...previewStyle,
                      padding: 18,
                      boxShadow: "0 12px 28px rgba(15, 23, 42, 0.06)",
                    }}
                  >
                    <BlockStack gap="300">
                      <InlineStack align="space-between" blockAlign="center">
                        <Text as="p" variant="headingSm" fontWeight="semibold">
                          Store reviews
                        </Text>
                        <Text as="span" variant="bodySm" tone="subdued">
                          Live counter
                        </Text>
                      </InlineStack>
                      <InlineStack gap="300" blockAlign="center">
                        <div
                          style={{
                            width: 44,
                            height: 44,
                            borderRadius: 999,
                            background: form.primaryColor,
                            color: "#ffffff",
                            display: "grid",
                            placeItems: "center",
                            fontWeight: 900,
                          }}
                        >
                          {"✓"}
                        </div>
                        <BlockStack gap="050">
                          <Text as="p" variant="headingLg" fontWeight="bold">
                            2,847
                          </Text>
                          <Text as="p" variant="bodySm" tone="subdued">
                            Total store reviews
                          </Text>
                        </BlockStack>
                      </InlineStack>
                    </BlockStack>
                  </div>
                </BlockStack>
              </InlineGrid>

              <div
                style={{
                  ...previewStyle,
                  padding: 16,
                  boxShadow: "0 12px 28px rgba(15, 23, 42, 0.06)",
                }}
              >
                <InlineStack align="space-between" blockAlign="center" gap="400" wrap>
                  <BlockStack gap="100">
                    <Text as="p" variant="headingSm" fontWeight="semibold">
                      Write a Review button
                    </Text>
                    <Text as="p" variant="bodySm" tone="subdued">
                      Uses your global accent color and radius.
                    </Text>
                  </BlockStack>
                  <div
                    role="presentation"
                    style={{
                      minWidth: 220,
                      border: `1px solid ${form.primaryColor}`,
                      borderRadius: radius,
                      background: form.primaryColor,
                      color: "#ffffff",
                      padding: "12px 22px",
                      fontWeight: 800,
                      boxShadow: `0 10px 22px ${form.primaryColor}38`,
                    }}
                  >
                    Write a Review
                  </div>
                </InlineStack>
              </div>
            </BlockStack>
          </div>
        </Box>
      </BlockStack>
    </Card>
  );
}

BrandingPreview.propTypes = {
  form: PropTypes.shape({
    starColor: PropTypes.string.isRequired,
    primaryColor: PropTypes.string.isRequired,
    textColor: PropTypes.string.isRequired,
    bgColor: PropTypes.string.isRequired,
    borderColor: PropTypes.string.isRequired,
    borderRadius: PropTypes.number.isRequired,
  }).isRequired,
};
