import {
    Badge,
    BlockStack,
    Box,
    Card,
    InlineStack,
    Popover,
    ActionList,
    Button,
    Tabs,
    Text,
} from "@shopify/polaris";
import { useState, useCallback } from "react";
import PropTypes from "prop-types";
import { TEMPLATE_DESCRIPTIONS, TEMPLATE_LABELS } from "@/utils/constants/emails";
import TemplateEditor from "@/components/settings/email/TemplateEditor";
import { EMAIL_TEMPLATE_SAMPLES } from "@/utils/constants/emailTemplateSamples";

EmailTemplatesCard.propTypes = {
    templateTypes: PropTypes.arrayOf(PropTypes.string).isRequired,
    selectedTab: PropTypes.number.isRequired,
    onSelectTab: PropTypes.func.isRequired,
    currentType: PropTypes.string.isRequired,
    currentTemplateState: PropTypes.object.isRequired,
    templateState: PropTypes.object.isRequired,
    onChangeTemplate: PropTypes.func.isRequired,
    onSave: PropTypes.func.isRequired,
    onPreview: PropTypes.func.isRequired,
    saving: PropTypes.bool,
    saved: PropTypes.bool,
};

export default function EmailTemplatesCard({
    templateTypes,
    selectedTab,
    onSelectTab,
    currentType,
    currentTemplateState,
    templateState,
    onChangeTemplate,
    onSave,
    onPreview,
    saving,
    saved,
}) {
    const [samplesOpen, setSamplesOpen] = useState(false);
    const toggleSamples = useCallback(() => setSamplesOpen((o) => !o), []);
    const closeSamples = useCallback(() => setSamplesOpen(false), []);

    const handleLoadSample = useCallback((sample) => {
        onChangeTemplate({
            subject: sample.subject,
            bodyHtml: sample.bodyHtml,
        });
        closeSamples();
    }, [onChangeTemplate, closeSamples]);

    const sampleActions = EMAIL_TEMPLATE_SAMPLES.map((sample) => ({
        content: sample.label,
        helpText: sample.bestFor,
        onAction: () => handleLoadSample(sample),
    }));

    const tabs = templateTypes.map((type) => ({
        id: type,
        content: (
            <InlineStack gap="100" blockAlign="center">
                <Text>{TEMPLATE_LABELS[type]}</Text>
                {templateState[type]?.isActive
                    ? <Badge tone="success">Active</Badge>
                    : <Badge tone="attention">Off</Badge>}
            </InlineStack>
        ),
    }));

    return (
        <Box paddingBlockEnd="600">
            <Card padding="0">
                <Box padding="400">
                    <InlineStack align="space-between" blockAlign="center">
                        <BlockStack gap="050">
                            <Text variant="headingMd" fontWeight="semibold">Email Templates</Text>
                            <Text variant="bodySm" tone="subdued">
                                Customize the content of each email. Use <code>{"{{variable}}"}</code> placeholders, see hints on the right.
                            </Text>
                        </BlockStack>

                        {/* ── Load Sample button ── */}
                        <div style={{ paddingTop: "8px" }}>
                            <Popover
                                active={samplesOpen}
                                activator={
                                    <Button
                                        onClick={toggleSamples}
                                        disclosure="down"
                                        size="slim"
                                        variant="secondary"
                                    >
                                        Load sample
                                    </Button>
                                }
                                onClose={closeSamples}
                                preferredAlignment="right"
                            >
                                <ActionList
                                    actionRole="menuitem"
                                    sections={[
                                        {
                                            title: "Choose a template style",
                                            items: sampleActions,
                                        },
                                    ]}
                                />
                            </Popover>
                        </div>
                    </InlineStack>
                </Box>

                <Tabs tabs={tabs} selected={selectedTab} onSelect={onSelectTab}>
                    <Box padding="400" paddingBlockEnd="400">
                        <TemplateEditor
                            type={currentType}
                            description={TEMPLATE_DESCRIPTIONS[currentType]}
                            state={currentTemplateState}
                            onChange={onChangeTemplate}
                            onSave={onSave}
                            onPreview={onPreview}
                            saving={saving}
                            saved={saved}
                        />
                    </Box>
                </Tabs>
            </Card>
        </Box>
    );
}