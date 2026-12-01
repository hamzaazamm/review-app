const SHOP_NAME_QUERY = `#graphql
  query GetShopName {
    shop {
      id
      name
    }
  }
`;

export async function fetchShopName(admin) {
    const res = await admin.graphql(SHOP_NAME_QUERY);
    const { data } = await res.json();
    return data?.shop?.name ?? null;
}

export async function fetchShopId(admin) {
    const res = await admin.graphql(SHOP_NAME_QUERY);
    const { data } = await res.json();
    return data?.shop?.id ?? null;
}

const SHOP_EMAIL_QUERY = `#graphql
  query GetShopEmail {
    shop {
      email
    }
  }
`;

export async function fetchShopEmail(admin) {
    try {
        const res = await admin.graphql(SHOP_EMAIL_QUERY);
        const { data } = await res.json();
        return data?.shop?.email ?? null;
    } catch {
        return null;
    }
}
