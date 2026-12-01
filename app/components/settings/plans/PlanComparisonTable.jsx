import { PLAN_COMPARISON_ROWS, PLANS } from "@/utils/constants/plans";
import {
    Badge,
    BlockStack,
    Box,
    Button,
    Card,
    Divider,
    Icon,
    InlineStack,
    Text,
} from "@shopify/polaris";
import { CheckSmallIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";
import PlanRow from "./PlanRow";

export default function PlanComparisonTable({ isPro, isStarter, managePlanLoading, onManagePlan }) {
    const starterPlan = PLANS.starter;
    const proPlan = PLANS.pro;

    return (
        <Card padding="0">

            {/* Plan header row */}
            <PlanRow background="bg-surface-secondary" paddingBlock="400">
                <div />

                {/* Starter */}
                <BlockStack gap="150">
                    <Text variant="headingMd" fontWeight="bold" alignment="center">
                        {starterPlan.name}
                    </Text>
                    <InlineStack align="center" gap="100" blockAlign="baseline">
                        <Text variant="headingXl" fontWeight="bold">${starterPlan.price}</Text>
                        <Text variant="bodySm" tone="subdued">/month</Text>
                    </InlineStack>
                    <Text variant="bodySm" tone="subdued" alignment="center">
                        {starterPlan.subtitle}
                    </Text>
                    {isStarter && !isPro && (
                        <InlineStack align="center">
                            <Badge tone="success">Current plan</Badge>
                        </InlineStack>
                    )}
                </BlockStack>

                {/* Pro */}
                <BlockStack gap="150">
                    <InlineStack align="center" gap="200">
                        <Text variant="headingMd" fontWeight="bold">{proPlan.name}</Text>
                        <Badge tone="magic">Most Popular</Badge>
                    </InlineStack>
                    <InlineStack align="center" gap="100" blockAlign="baseline">
                        <Text variant="headingXl" fontWeight="bold">${proPlan.price}</Text>
                        <Text variant="bodySm" tone="subdued">/month</Text>
                    </InlineStack>
                    <Text variant="bodySm" tone="success" alignment="center">
                        {proPlan.annualSavingsLabel}
                    </Text>
                    {isPro && (
                        <InlineStack align="center">
                            <Badge tone="success">Current plan</Badge>
                        </InlineStack>
                    )}
                </BlockStack>
            </PlanRow>

            <Divider />

            {/* CTA row */}
            <PlanRow paddingBlock="400">
                <div />
                <Button fullWidth disabled={isStarter && !isPro} onClick={!isStarter && !isPro ? onManagePlan : undefined} loading={!isStarter && !isPro ? managePlanLoading : false}>
                    {isStarter && !isPro ? "Current plan" : "Subscribe to Starter"}
                </Button>
                <Button
                    variant="primary"
                    fullWidth
                    onClick={onManagePlan}
                    loading={managePlanLoading}
                >
                    {isPro ? "Manage plan" : "Upgrade to Spark Pro"}
                </Button>
            </PlanRow>

            <Divider />

            {/* Feature rows with category headers */}
            {PLAN_COMPARISON_ROWS.map(({ category, label, starter, pro }, i) => (
                <Box key={category ?? label}>
                    {category ? (
                        <PlanRow background="bg-surface-secondary" paddingBlock="200">
                            <Text variant="headingSm" fontWeight="semibold" tone="subdued">
                                {category}
                            </Text>
                            <div />
                            <div />
                        </PlanRow>
                    ) : (
                        <PlanRow>
                            <Text variant="bodyMd">{label}</Text>
                            <InlineStack align="center">
                                {starter
                                    ? <Icon source={CheckSmallIcon} tone="success" />
                                    : <Text tone="subdued" variant="bodySm">—</Text>
                                }
                            </InlineStack>
                            <InlineStack align="center">
                                {pro
                                    ? <Icon source={CheckSmallIcon} tone="success" />
                                    : <Text tone="subdued" variant="bodySm">—</Text>
                                }
                            </InlineStack>
                        </PlanRow>
                    )}
                    {i < PLAN_COMPARISON_ROWS.length - 1 && <Divider />}
                </Box>
            ))}
        </Card>
    );
}

PlanComparisonTable.propTypes = {
    isPro: PropTypes.bool.isRequired,
    isStarter: PropTypes.bool.isRequired,
    managePlanLoading: PropTypes.bool.isRequired,
    onManagePlan: PropTypes.func.isRequired,
};
