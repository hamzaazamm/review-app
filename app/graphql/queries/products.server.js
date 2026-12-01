export const SINGLE_PRODUCT_QUERY = `
  query getProduct($id: ID!) {
    product(id: $id) {
      id
      title
      handle
      productType
      vendor
      tags
      featuredImage {
        url
        altText
      }
      variants(first: 10) {
        edges {
          node {
            sku
            barcode
          }
        }
      }
      collections(first: 10) {
        edges {
          node {
            title
          }
        }
      }
    }
  }
`;

export async function fetchProductById(admin, gid) {
    const res = await admin.graphql(SINGLE_PRODUCT_QUERY, { variables: { id: gid } });
    const { data } = await res.json();
    return data?.product ?? null;
}

export const ALL_PRODUCTS_QUERY = `
  query getAllProducts($cursor: String) {
    products(first: 50, after: $cursor) {
      pageInfo {
        hasNextPage
        endCursor
      }
      edges {
        node {
          id
          title
          vendor
          productType
          status
          featuredImage {
            url
            altText
          }
        }
      }
    }
  }
`;

export async function fetchAllProducts(admin) {
    let allProducts = [];
    let cursor = null;
    let hasNextPage = true;

    while (hasNextPage) {
        const res = await admin.graphql(ALL_PRODUCTS_QUERY, {
            variables: { cursor },
        });

        const { data } = await res.json();
        const { edges, pageInfo } = data.products;

        allProducts = [...allProducts, ...edges.map((e) => e.node)];
        hasNextPage = pageInfo.hasNextPage;
        cursor = pageInfo.endCursor;
    }

    return allProducts;
}

// ── Import-specific query: includes handle + variant SKUs for product resolution

const IMPORT_PRODUCTS_QUERY = `
  query getProductsForImport($cursor: String) {
    products(first: 250, after: $cursor) {
      pageInfo {
        hasNextPage
        endCursor
      }
      edges {
        node {
          id
          title
          handle
          variants(first: 100) {
            edges {
              node {
                sku
              }
            }
          }
        }
      }
    }
  }
`;

export async function fetchAllProductsForImport(admin) {
    const products = [];
    let cursor = null;
    let hasNextPage = true;

    while (hasNextPage) {
        const res = await admin.graphql(IMPORT_PRODUCTS_QUERY, { variables: { cursor } });
        const { data } = await res.json();
        const { edges, pageInfo } = data.products;

        for (const { node } of edges) {
            products.push({
                id:     node.id,
                title:  node.title,
                handle: node.handle,
                skus:   node.variants.edges
                    .map((e) => e.node.sku)
                    .filter(Boolean),
            });
        }

        hasNextPage = pageInfo.hasNextPage;
        cursor = pageInfo.endCursor;
    }

    return products;
}
