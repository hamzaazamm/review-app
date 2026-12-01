import {
  BlockStack,
  Card,
  Icon,
  InlineGrid,
  InlineStack,
  Text,
} from "@shopify/polaris";
import { ArrowDownIcon, ArrowUpIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";

function TrendIndicator({ delta }) {
  if (delta === null || delta === undefined || delta === 0) return null;
  const positive = delta > 0;
  return (
    <InlineStack gap="025" blockAlign="center" align="start">
      <span>
        <Icon
          source={positive ? ArrowUpIcon : ArrowDownIcon}
          tone={positive ? "success" : "critical"}
        />
      </span>
      <Text variant="bodyMd" tone={positive ? "success" : "critical"} fontWeight="medium">
        {Math.abs(delta).toLocaleString()}
      </Text>
    </InlineStack>
  );
}

TrendIndicator.propTypes = {
  delta: PropTypes.number,
};

export default function ReviewsSummaryCards({ summary }) {
  const { trends } = summary;

  const cards = [
    {
      label: "Matching reviews",
      value: summary.total.toLocaleString(),
      trend: trends?.total,
    },
    {
      label: "Pending",
      value: summary.pending.toLocaleString(),
      trend: null,
    },
    {
      label: "Average rating",
      value: summary.averageRating ? summary.averageRating.toFixed(1) : "0.0",
      trend: trends?.averageRating,
    },
    {
      label: "Published rate",
      value: `${summary.publishedRate}%`,
      trend: trends?.publishedRate,
    },
  ];

  return (
    <InlineGrid columns={{ xs: 1, sm: 2, md: 4 }} gap="400">
      {cards.map((card) => (
        <Card key={card.label} padding="400">
          <BlockStack gap="100">
            <Text variant="bodySm" fontWeight="bold">{card.label}</Text>
            <InlineStack gap="200" blockAlign="center">
              <Text variant="headingLg" as="p">{card.value}</Text>
              <TrendIndicator delta={card.trend} />
            </InlineStack>
          </BlockStack>
        </Card>
      ))}
    </InlineGrid>
  );
}

ReviewsSummaryCards.propTypes = {
  summary: PropTypes.shape({
    total: PropTypes.number.isRequired,
    pending: PropTypes.number.isRequired,
    averageRating: PropTypes.number.isRequired,
    publishedRate: PropTypes.number.isRequired,
    trends: PropTypes.shape({
      total: PropTypes.number,
      averageRating: PropTypes.number,
      publishedRate: PropTypes.number,
    }),
  }).isRequired,
};
