import {
    METAFIELD_NAMESPACES,
    METAFIELD_KEYS,
    METAFIELD_TYPES,
    STANDARD_DEFINITION_GIDS,
} from "@/utils/constants/metafields";

export const REGISTER_METAFIELD_DEFINITION = `#graphql
  mutation CreateMetafieldDefinition($definition: MetafieldDefinitionInput!) {
    metafieldDefinitionCreate(definition: $definition) {
      createdDefinition {
        id
        name
        namespace
        key
      }
      userErrors {
        field
        message
        code
      }
    }
  }
`;

export const SET_PRODUCT_METAFIELD = `#graphql
  mutation MetafieldsSet($metafields: [MetafieldsSetInput!]!) {
    metafieldsSet(metafields: $metafields) {
      metafields {
        id
        namespace
        key
        value
      }
      userErrors {
        field
        message
        code
      }
    }
  }
`;

const ENABLE_STANDARD_DEFINITION = `#graphql
  mutation StandardMetafieldDefinitionEnable($id: ID!, $ownerType: MetafieldOwnerType!) {
    standardMetafieldDefinitionEnable(id: $id, ownerType: $ownerType) {
      createdDefinition { id name }
      userErrors { field message code }
    }
  }
`;

export async function registerReviewMetafieldDefinition(admin) {
    const response = await admin.graphql(REGISTER_METAFIELD_DEFINITION, {
        variables: {
            definition: {
                name: "Review Status",
                namespace: METAFIELD_NAMESPACES.APP_REVIEWS,
                key: METAFIELD_KEYS.STATUS,
                type: METAFIELD_TYPES.SINGLE_LINE_TEXT,
                ownerType: "PRODUCT",
                description: "Controls Write a Review section visibility",
                access: {
                    admin: "MERCHANT_READ_WRITE",
                    storefront: "PUBLIC_READ",
                },
            },
        },
    });

    const data = await response.json();
    const errors = data.data?.metafieldDefinitionCreate?.userErrors ?? [];
    const realErrors = errors.filter((e) => e.code !== "ALREADY_EXISTS" && e.code !== "TAKEN");

    if (realErrors.length > 0) {
        console.error("[metafield] Definition error:", realErrors);
    }
}

export async function setProductReviewMetafield(admin, productGid, status) {
    const response = await admin.graphql(SET_PRODUCT_METAFIELD, {
        variables: {
            metafields: [
                {
                    ownerId: productGid,
                    namespace: METAFIELD_NAMESPACES.APP_REVIEWS,
                    key: METAFIELD_KEYS.STATUS,
                    type: METAFIELD_TYPES.SINGLE_LINE_TEXT,
                    value: status,
                },
            ],
        },
    });

    const data = await response.json();
    const errors = data.data?.metafieldsSet?.userErrors ?? [];

    if (errors.length > 0) {
        console.error("[metafield] Set error:", errors);
        throw new Error(errors[0].message);
    }

    return data.data?.metafieldsSet?.metafields[0];
}

export async function setProductReviewStats(admin, productGid, { avgRating, count }) {
    const ratingValue = count > 0 ? Math.round(avgRating * 10) / 10 : 0;

    const response = await admin.graphql(SET_PRODUCT_METAFIELD, {
        variables: {
            metafields: [
                {
                    ownerId: productGid,
                    namespace: METAFIELD_NAMESPACES.STANDARD_REVIEWS,
                    key: METAFIELD_KEYS.RATING,
                    type: METAFIELD_TYPES.RATING,
                    value: JSON.stringify({
                        value: String(ratingValue),
                        scale_min: "1.0",
                        scale_max: "5.0",
                    }),
                },
                {
                    ownerId: productGid,
                    namespace: METAFIELD_NAMESPACES.STANDARD_REVIEWS,
                    key: METAFIELD_KEYS.RATING_COUNT,
                    type: METAFIELD_TYPES.NUMBER_INTEGER,
                    value: String(count),
                },
            ],
        },
    });

    const data = await response.json();
    const errors = data.data?.metafieldsSet?.userErrors ?? [];
    if (errors.length > 0) {
        console.error("[metafield] setProductReviewStats error:", errors);
    }
}

export async function setWidgetStylesMetafield(admin, shopGid, metafieldKey, stylesObject) {
    const response = await admin.graphql(SET_PRODUCT_METAFIELD, {
        variables: {
            metafields: [
                {
                    ownerId: shopGid,
                    namespace: METAFIELD_NAMESPACES.APP_REVIEWS,
                    key: metafieldKey,
                    type: "json",
                    value: JSON.stringify(stylesObject),
                },
            ],
        },
    });

    const data = await response.json();
    const errors = data.data?.metafieldsSet?.userErrors ?? [];

    if (errors.length > 0) {
        console.error("[metafield] setWidgetStylesMetafield error:", errors);
    }
}

export async function enableStandardReviewDefinitions(admin) {
    for (const id of STANDARD_DEFINITION_GIDS) {
        try {
            const res = await admin.graphql(ENABLE_STANDARD_DEFINITION, {
                variables: { id, ownerType: "PRODUCT" },
            });
            const data = await res.json();
            const errors = data.data?.standardMetafieldDefinitionEnable?.userErrors ?? [];
            const realErrors = errors.filter((e) => e.code !== "ALREADY_EXISTS" && e.code !== "TAKEN");
            if (realErrors.length > 0) {
                console.error("[metafield] enableStandardReviewDefinitions error:", realErrors);
            }
        } catch (err) {
            console.warn("[metafield] enableStandardReviewDefinitions warning:", err.message);
        }
    }
}
