const DISCOUNT_CODE_BASIC_CREATE = `#graphql
  mutation DiscountCodeBasicCreate($basicCodeDiscount: DiscountCodeBasicInput!) {
    discountCodeBasicCreate(basicCodeDiscount: $basicCodeDiscount) {
      codeDiscountNode {
        id
      }
      userErrors {
        field
        message
        code
      }
    }
  }
`;

export async function createBasicDiscountCode(admin, { title, code, discountPercent, minOrderAmount }) {
    const input = {
        title,
        code,
        startsAt: new Date().toISOString(),
        usageLimit: 1,
        appliesOncePerCustomer: true,
        customerGets: {
            value: { percentage: discountPercent },
            items: { all: true },
        },
        customerSelection: { all: true },
        ...(minOrderAmount
            ? { minimumRequirement: { subtotal: { greaterThanOrEqualToSubtotal: minOrderAmount } } }
            : {}),
    };

    const res = await admin.graphql(DISCOUNT_CODE_BASIC_CREATE, {
        variables: { basicCodeDiscount: input },
    });

    const { data } = await res.json();
    const userErrors = data?.discountCodeBasicCreate?.userErrors ?? [];

    if (userErrors.length > 0) {
        throw new Error(`Shopify discount creation failed: ${userErrors[0].message}`);
    }

    return data?.discountCodeBasicCreate?.codeDiscountNode?.id ?? null;
}
