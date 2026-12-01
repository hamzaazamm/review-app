import { emailService } from "@/services/email.service";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";

const PRODUCTS_QUERY = `#graphql
  query GetReviewRequestProducts($ids: [ID!]!) {
    nodes(ids: $ids) {
      ... on Product {
        id
        title
        handle
        featuredMedia {
          preview {
            image {
              url
            }
          }
        }
      }
    }
  }
`;

const ORDER_CONTACT_QUERY = `#graphql
  query GetOrderContact($id: ID!) {
    order(id: $id) {
      id
      email
      customer {
        email
        firstName
      }
    }
  }
`;

function isDeliveredOrder(order) {
    const fulfillments = order.fulfillments || [];
    return fulfillments.some((fulfillment) => {
        const status = fulfillment.shipment_status || fulfillment.delivery_status || fulfillment.status;
        return String(status || "").toLowerCase() === "delivered";
    });
}

function isArchivedOrder(order) {
    return Boolean(order.closed_at);
}

function shouldProcessTrigger(order, trigger) {
    if (trigger === "delivered") return isDeliveredOrder(order);
    if (trigger === "archived") return isArchivedOrder(order);
    return true;
}

async function resolveCustomerContact({ admin, order, logPrefix }) {
    let customerEmail = order.email || order.customer?.email || order.contact_email;
    let customerName = order.customer?.first_name || "Customer";
    let emailSource = order.email
        ? "order.email"
        : order.customer?.email
            ? "customer.email"
            : order.contact_email
                ? "contact_email"
                : "none";

    if (!customerEmail && order.id) {
        try {
            const gid = String(order.admin_graphql_api_id || `gid://shopify/Order/${order.id}`);
            const res = await admin.graphql(ORDER_CONTACT_QUERY, { variables: { id: gid } });
            const json = await res.json();
            const fetchedOrder = json?.data?.order;
            customerEmail = fetchedOrder?.email || fetchedOrder?.customer?.email || null;
            customerName = fetchedOrder?.customer?.firstName || customerName;
            emailSource = customerEmail ? "admin.graphql.order" : "none";
        } catch (err) {
            console.warn(`${logPrefix} order email fetch failed:`, err.message);
        }
    }

    return { customerEmail, customerName, emailSource };
}

async function resolveProducts({ admin, order, logPrefix }) {
    const lineItems = order.line_items ?? [];
    const rawProductIds = [...new Set(lineItems.map((item) => item.product_id).filter(Boolean))];
    if (rawProductIds.length === 0) {
        return { products: [], lineItemCount: lineItems.length };
    }

    let products = rawProductIds.map((id) => ({
        id: String(id),
        title: "",
        handle: null,
        imageUrl: null,
    }));

    try {
        const gids = rawProductIds.map((id) => `gid://shopify/Product/${id}`);
        const res = await admin.graphql(PRODUCTS_QUERY, { variables: { ids: gids } });
        const json = await res.json();
        const nodes = json?.data?.nodes ?? [];
        products = nodes
            .filter((node) => node && node.id)
            .map((node) => ({
                id: node.id.replace("gid://shopify/Product/", ""),
                title: node.title,
                handle: node.handle,
                imageUrl: node.featuredMedia?.preview?.image?.url || null,
            }));
    } catch (err) {
        console.warn(`${logPrefix} product email data fetch failed:`, err.message);
    }

    return { products, lineItemCount: lineItems.length };
}

export async function queueReviewRequestFromOrderWebhook({ shop, order, admin, trigger }) {
    const logPrefix = `[webhook:orders.${trigger}]`;

    console.log(`${logPrefix} received`, {
        shop,
        orderId: order.id,
        orderName: order.name || `#${order.order_number}`,
        trigger,
    });

    const shopSettings = await shopSettingsRepository.getByShop(shop);
    if (!shopSettings) {
        console.warn(`${logPrefix} skipped: shop settings not found`, { shop });
        return null;
    }
    if (!shopSettings.emailSchedulingEnabled) {
        console.warn(`${logPrefix} skipped: email scheduling disabled`, { shop });
        return null;
    }
    const configuredTrigger = shopSettings.emailTrigger || "fulfilled";
    if (configuredTrigger !== trigger) {
        console.log(`${logPrefix} skipped: trigger mismatch`, {
            shop,
            emailTrigger: configuredTrigger,
            webhookTrigger: trigger,
        });
        return null;
    }
    if (!shouldProcessTrigger(order, trigger)) {
        console.warn(`${logPrefix} skipped: order state does not match trigger`, {
            shop,
            orderId: order.id,
            trigger,
        });
        return null;
    }

    if (!shopSettings.smtpHost || !shopSettings.smtpUser || !shopSettings.smtpPass) {
        console.warn(`${logPrefix} SMTP not configured — requests will be queued but emails will not be sent`, {
            shop,
            hasHost: Boolean(shopSettings.smtpHost),
            hasUser: Boolean(shopSettings.smtpUser),
            hasPass: Boolean(shopSettings.smtpPass),
        });
    }

    const { customerEmail, customerName, emailSource } = await resolveCustomerContact({ admin, order, logPrefix });
    console.log(`${logPrefix} contact resolved`, {
        shop,
        orderId: order.id,
        hasEmail: Boolean(customerEmail),
        emailSource,
    });

    if (!customerEmail) {
        console.warn(`${logPrefix} skipped: order has no customer email`, { shop, orderId: order.id });
        return null;
    }

    const { products, lineItemCount } = await resolveProducts({ admin, order, logPrefix });
    if (products.length === 0) {
        console.warn(`${logPrefix} skipped: no product ids in line items`, {
            shop,
            orderId: order.id,
            lineItemCount,
        });
        return null;
    }

    return emailService.queueReviewRequest({
        shopDomain: shop,
        orderId: String(order.id),
        orderName: order.name || `#${order.order_number}`,
        customerEmail,
        customerName,
        products,
        trigger,
        delayAmount: shopSettings.emailDelayDays ?? 1,
        delayUnit: shopSettings.emailDelayUnit || "days",
        maxProductsPerOrder: shopSettings.emailMaxProductsPerOrder ?? 5,
        skipReviewedProducts: shopSettings.emailSkipReviewedProducts !== false,
        requestScope: shopSettings.emailRequestScope || "order",
    });
}
