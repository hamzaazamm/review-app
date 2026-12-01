import { Badge, BlockStack, Box, InlineStack, ProgressBar, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function ImportStepProgress({ step, importSteps, activeImportStep, stepProgress }) {
    return (
        <Box
            padding="300"
            borderWidth="025"
            borderColor="border"
            borderRadius="200"
            background="bg-surface-secondary"
        >
            <BlockStack gap="300">
                <InlineStack align="space-between" blockAlign="center">
                    <Text variant="headingSm" fontWeight="semibold">
                        Import setup
                    </Text>
                    <Text variant="bodySm" tone="subdued">
                        Step {activeImportStep} of {importSteps.length}
                    </Text>
                </InlineStack>

                <div className="spark-import-progress">
                    <style>
                        {`
                            .spark-import-progress .Polaris-ProgressBar {
                                --pc-progress-bar-indicator: #8a3ffc !important;
                                --pc-progress-bar-background: var(--p-color-bg-fill-tertiary) !important;
                            }
                        `}
                    </style>
                    <ProgressBar progress={stepProgress} size="small" />
                </div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                        gap: "8px",
                    }}
                >
                    {importSteps.map((item, index) => {
                        const isComplete = step > item.value;
                        const isActive = step === item.value;

                        return (
                            <Box
                                key={item.value}
                                padding="200"
                                borderWidth="025"
                                borderColor={isActive ? "border-emphasis" : "border"}
                                borderRadius="200"
                                background={isActive ? "bg-surface" : "bg-surface-secondary"}
                            >
                                <InlineStack gap="200" blockAlign="start" wrap={false}>
                                    <Badge
                                        tone={isComplete ? "success" : isActive ? "info" : undefined}
                                    >
                                        {index + 1}
                                    </Badge>
                                    <BlockStack gap="050">
                                        <Text
                                            variant="bodySm"
                                            fontWeight={isActive ? "semibold" : "regular"}
                                            tone={isActive || isComplete ? undefined : "subdued"}
                                        >
                                            {item.title}
                                        </Text>
                                        <Text variant="bodySm" tone="subdued">
                                            {item.description}
                                        </Text>
                                    </BlockStack>
                                </InlineStack>
                            </Box>
                        );
                    })}
                </div>
            </BlockStack>
        </Box>
    );
}

ImportStepProgress.propTypes = {
    step: PropTypes.number.isRequired,
    importSteps: PropTypes.arrayOf(PropTypes.object).isRequired,
    activeImportStep: PropTypes.number.isRequired,
    stepProgress: PropTypes.number.isRequired,
};
