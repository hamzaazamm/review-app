import { FAQS } from "@/utils/constants/support";
import {
  Box,
  Card,
  Collapsible,
  Divider,
  Icon,
  InlineStack,
  Text,
} from "@shopify/polaris";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  QuestionCircleIcon,
} from "@shopify/polaris-icons";
import PropTypes from "prop-types";

export default function FaqCard({ openFaq, onToggle }) {
  return (
    <Card padding="0">
      <Box padding="400">
        <InlineStack gap="200" blockAlign="center">
          <span>
            <Icon source={QuestionCircleIcon} tone="subdued" />
          </span>
          <Text variant="headingMd" fontWeight="semibold">
            Frequently asked questions
          </Text>
        </InlineStack>
      </Box>
      {FAQS.map((faq, i) => (
        <Box key={faq.q}>
          <Divider />
          <button
            onClick={() => onToggle(i)}
            style={{
              all: "unset",
              display: "block",
              width: "100%",
              cursor: "pointer",
              boxSizing: "border-box",
            }}
          >
            <Box padding="400">
              <InlineStack align="space-between" blockAlign="center" gap="400">
                <Text variant="bodyMd" fontWeight="medium">
                  {faq.q}
                </Text>
                <span>
                  <Icon
                    source={openFaq === i ? ChevronUpIcon : ChevronDownIcon}
                    tone="subdued"
                  />
                </span>
              </InlineStack>
            </Box>
          </button>
          <Collapsible open={openFaq === i} id={`faq-${i}`}>
            <Box
              paddingInlineStart="400"
              paddingInlineEnd="400"
              paddingBlockEnd="400"
            >
              <Text variant="bodySm" tone="subdued">
                {faq.a}
              </Text>
            </Box>
          </Collapsible>
        </Box>
      ))}
    </Card>
  );
}

FaqCard.propTypes = {
  openFaq: PropTypes.number,
  onToggle: PropTypes.func.isRequired,
};
