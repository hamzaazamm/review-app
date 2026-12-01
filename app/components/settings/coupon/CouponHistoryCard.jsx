import { COUPON_HISTORY_HEADINGS } from "@/utils/constants/coupon";
import { formatDate } from "@/utils/helpers/date";
import { Badge, BlockStack, Box, Card, Divider, IndexTable, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function CouponHistoryCard({ coupons, total }) {
  const rowMarkup = coupons.map((coupon, index) => (
    <IndexTable.Row id={coupon.id} key={coupon.id} position={index}>
      <IndexTable.Cell>
        <Text variant="bodySm" fontWeight="semibold">
          {coupon.review?.name || coupon.review?.email || "—"}
        </Text>
        {coupon.review?.name && coupon.review?.email && (
          <Text variant="bodySm" tone="subdued">{coupon.review.email}</Text>
        )}
      </IndexTable.Cell>
      <IndexTable.Cell>
        <Text variant="bodySm" tone="subdued">
          {coupon.review?.productTitle || "—"}
        </Text>
      </IndexTable.Cell>
      <IndexTable.Cell>
        <Text variant="bodyMd" fontWeight="semibold">{coupon.code}</Text>
      </IndexTable.Cell>
      <IndexTable.Cell>
        <Badge tone="info">{coupon.discountLabel || "Discount"}</Badge>
      </IndexTable.Cell>
      <IndexTable.Cell>
        {coupon.usedAt ? (
          <Badge tone="success">Used</Badge>
        ) : (
          <Badge>Unused</Badge>
        )}
      </IndexTable.Cell>
      <IndexTable.Cell>
        <Text variant="bodySm" tone="subdued">{formatDate(coupon.createdAt)}</Text>
      </IndexTable.Cell>
    </IndexTable.Row>
  ));

  return (
    <Card padding="0">
      <Box paddingBlockStart="400" paddingBlockEnd="200" paddingInline="400">
        <BlockStack gap="050">
          <Text variant="headingMd" as="h2">Issued coupons</Text>
          <Text variant="bodySm" tone="subdued">
            {total} coupon{total !== 1 ? "s" : ""} issued in total
          </Text>
        </BlockStack>
      </Box>
      <Divider />
      {coupons.length === 0 ? (
        <Box padding="600">
          <Text variant="bodySm" tone="subdued" alignment="center">
            No coupons issued yet. Enable coupon rewards and approve reviews to start issuing codes.
          </Text>
        </Box>
      ) : (
        <IndexTable
          resourceName={{ singular: "coupon", plural: "coupons" }}
          itemCount={coupons.length}
          headings={COUPON_HISTORY_HEADINGS}
          selectable={false}
        >
          {rowMarkup}
        </IndexTable>
      )}
    </Card>
  );
}

CouponHistoryCard.propTypes = {
  coupons: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      code: PropTypes.string.isRequired,
      usedAt: PropTypes.string,
      createdAt: PropTypes.string.isRequired,
      discountLabel: PropTypes.string,
      review: PropTypes.shape({
        name: PropTypes.string,
        email: PropTypes.string,
        productTitle: PropTypes.string,
        rating: PropTypes.number,
      }),
    }),
  ).isRequired,
  total: PropTypes.number.isRequired,
};
