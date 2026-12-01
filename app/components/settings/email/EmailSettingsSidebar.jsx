import VariableList from "@/components/settings/email/VariableList";
import { TEMPLATE_VARIABLES } from "@/utils/constants/emails";
import { BlockStack, Card, Divider, Text } from "@shopify/polaris";

export default function EmailSettingsSidebar() {
  return (
    <Card>
      <BlockStack gap="300">
        <Text variant="headingMd" fontWeight="semibold">Template Variables</Text>
        <Divider />
        <VariableList variables={TEMPLATE_VARIABLES} />
      </BlockStack>
    </Card>
  );
}
