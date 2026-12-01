import { Badge, IndexTable, Text } from "@shopify/polaris";
import PropTypes from "prop-types";
import { STATUS_MAP } from "@/utils/constants/dashboard";
import { buildRatingStars, formatReviewDate } from "@/utils/helpers/dashboard";

export default function ReviewRows({ recentReviews, onOpenReview }) {
    return recentReviews.map((review, index) => {
        const status = STATUS_MAP[review.status] || { tone: "default", label: review.status };
        const date = formatReviewDate(review.createdAt);

        return (
            <IndexTable.Row
                id={review.id}
                key={review.id}
                position={index}
                onClick={() => onOpenReview(review.id)}
            >
                <IndexTable.Cell>
                    <Text fontWeight="semibold">{review.name}</Text>
                </IndexTable.Cell>
                <IndexTable.Cell>
                    <Text tone="subdued" truncate>
                        {review.productTitle || "\u2014"}
                    </Text>
                </IndexTable.Cell>
                <IndexTable.Cell>
                    <Text>{buildRatingStars(review.rating)}</Text>
                </IndexTable.Cell>
                <IndexTable.Cell>
                    <Badge tone={status.tone}>{status.label}</Badge>
                </IndexTable.Cell>
                <IndexTable.Cell>
                    <Text tone="subdued">{date}</Text>
                </IndexTable.Cell>
            </IndexTable.Row>
        );
    });
}

ReviewRows.propTypes = {
    recentReviews: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.string.isRequired,
            name: PropTypes.string,
            rating: PropTypes.number,
            status: PropTypes.string,
            productTitle: PropTypes.string,
            createdAt: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)]),
        }),
    ).isRequired,
    onOpenReview: PropTypes.func.isRequired,
};
