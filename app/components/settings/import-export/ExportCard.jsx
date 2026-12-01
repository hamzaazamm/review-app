import { BlockStack, Box, Button, Card, Icon, InlineStack, Text } from "@shopify/polaris";
import { ExportIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";
import { useEffect } from "react";

export default function ExportCard({ fetcher, totalReviews, disabled }) {
    const isSubmitting =
        fetcher.state === "submitting" && fetcher.formData?.get("intent") === "export";

    useEffect(() => {
        const csv = fetcher.data?.intent === "export" ? fetcher.data.csv : null;
        if (!csv) return;
        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `spark-reviews-export-${Date.now()}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }, [fetcher.data]);

    return (
        <Card>
            <BlockStack gap="400">
                <InlineStack gap="300" blockAlign="start" wrap={false}>
                    <Box
                        padding="250"
                        borderRadius="200"
                        background="bg-surface-secondary"
                    >
                        <Icon source={ExportIcon} tone="base" />
                    </Box>
                    <BlockStack gap="100">
                        <Text variant="headingMd" fontWeight="semibold">
                            Export Reviews
                        </Text>
                        <Text variant="bodySm" tone="subdued">
                            Download all {totalReviews} review{totalReviews !== 1 ? "s" : ""} as a CSV
                            file, including status, source, and public replies.
                        </Text>
                    </BlockStack>
                </InlineStack>

                {disabled ? (
                    <Box
                        padding="300"
                        borderWidth="025"
                        borderColor="border"
                        borderRadius="200"
                        background="bg-surface-secondary"
                    >
                        <Text variant="bodySm" tone="subdued">
                            CSV export is available on Spark Pro.
                        </Text>
                    </Box>
                ) : (
                    <Box paddingBlockStart="100">
                        <Button
                            onClick={() =>
                                fetcher.submit({ intent: "export" }, { method: "POST" })
                            }
                            loading={isSubmitting}
                            disabled={totalReviews === 0}
                        >
                            {totalReviews === 0 ? "No reviews to export" : "Export as CSV"}
                        </Button>
                    </Box>
                )}
            </BlockStack>
        </Card>
    );
}

ExportCard.propTypes = {
    fetcher: PropTypes.object.isRequired,
    totalReviews: PropTypes.number.isRequired,
    disabled: PropTypes.bool,
};
