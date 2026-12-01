import db from "@/db.server";

export const reviewRepository = {
  async getById(shopDomain, id) {
    return db.review.findFirst({ where: { id, shopDomain } });
  },

  async create(data) {
    return db.review.create({ data });
  },

  async update(shopDomain, id, data) {
    return db.review.updateMany({ where: { id, shopDomain }, data });
  },

  async updateStatus(shopDomain, id, status) {
    return db.review.updateMany({ where: { id, shopDomain }, data: { status } });
  },

  async delete(shopDomain, id) {
    return db.review.deleteMany({ where: { id, shopDomain } });
  },

  async list(shopDomain, { status, productId, skip = 0, take = 50 } = {}) {
    return db.review.findMany({
      where: {
        shopDomain,
        ...(status && status !== "all" ? { status } : {}),
        ...(productId ? { productId } : {}),
      },
      orderBy: { createdAt: "desc" },
      skip,
      take,
    });
  },

  async count(shopDomain, { status, query } = {}) {
    return db.review.count({
      where: {
        shopDomain,
        ...(status && status !== "all" ? { status } : {}),
        ...(query ? { name: { contains: query, mode: "insensitive" } } : {}),
      },
    });
  },

  async countByStatus(shopDomain) {
    const grouped = await db.review.groupBy({
      by: ["status"],
      where: { shopDomain },
      _count: { status: true },
    });
    const counts = { all: 0, pending: 0, published: 0, rejected: 0, spam: 0, archived: 0 };
    let total = 0;
    for (const g of grouped) {
      counts[g.status] = g._count.status;
      total += g._count.status;
    }
    counts.all = total;
    return counts;
  },

  async countDistinctPublishedProducts(shopDomain) {
    const grouped = await db.review.groupBy({
      by: ["productId"],
      where: { shopDomain, status: "published" },
    });
    return grouped.length;
  },

  async getDistinctPublishedProductIds(shopDomain) {
    const grouped = await db.review.groupBy({
      by: ["productId"],
      where: { shopDomain, status: "published" },
    });
    return grouped.map((g) => g.productId).filter(Boolean);
  },

  async bulkUpdateStatus(shopDomain, ids, status) {
    return db.review.updateMany({
      where: { id: { in: ids }, shopDomain },
      data: { status },
    });
  },

  async bulkDelete(shopDomain, ids) {
    return db.review.deleteMany({
      where: { id: { in: ids }, shopDomain },
    });
  },

  async deleteAllByShop(shopDomain) {
    return db.$transaction([
      db.coupon.updateMany({ where: { shopDomain, reviewId: { not: null } }, data: { reviewId: null } }),
      db.reviewRequest.updateMany({ where: { shopDomain, reviewId: { not: null } }, data: { reviewId: null } }),
      db.review.deleteMany({ where: { shopDomain } }),
    ]);
  },

  async getManyByIds(shopDomain, ids) {
    return db.review.findMany({
      where: { id: { in: ids }, shopDomain },
      select: { id: true, productId: true },
    });
  },

  async getAdjacentIds(shopDomain, reviewId) {
    const current = await db.review.findFirst({
      where: { id: reviewId, shopDomain },
      select: { createdAt: true },
    });
    if (!current) return { prevId: null, nextId: null };

    const [prev, next] = await Promise.all([
      db.review.findFirst({
        where: { shopDomain, createdAt: { gt: current.createdAt } },
        orderBy: { createdAt: "asc" },
        select: { id: true },
      }),
      db.review.findFirst({
        where: { shopDomain, createdAt: { lt: current.createdAt } },
        orderBy: { createdAt: "desc" },
        select: { id: true },
      }),
    ]);

    return { prevId: prev?.id ?? null, nextId: next?.id ?? null };
  },

  async getProductStats(shopDomain, productId) {
    const cleanProductId = String(productId || "").replace("gid://shopify/Product/", "");
    const productIds = [cleanProductId, `gid://shopify/Product/${cleanProductId}`];

    const [count, agg] = await Promise.all([
      db.review.count({ where: { shopDomain, productId: { in: productIds }, status: "published" } }),
      db.review.aggregate({
        where: { shopDomain, productId: { in: productIds }, status: "published" },
        _avg: { rating: true },
      }),
    ]);
    return { count, avgRating: agg._avg.rating ?? 0 };
  },

  async getRatingDistribution(shopDomain) {
    const grouped = await db.review.groupBy({
      by: ["rating"],
      where: { shopDomain, status: "published", rating: { not: null } },
      _count: { rating: true },
      orderBy: { rating: "desc" },
    });
    const map = Object.fromEntries(grouped.map((g) => [g.rating, g._count.rating]));
    return [5, 4, 3, 2, 1].map((star) => ({ star, count: map[star] ?? 0 }));
  },

  async getTopProducts(shopDomain, limit = 5) {
    const grouped = await db.review.groupBy({
      by: ["productId", "productTitle"],
      where: { shopDomain, status: "published" },
      _count: { id: true },
      _avg: { rating: true },
      orderBy: { _count: { id: "desc" } },
      take: limit,
    });
    return grouped.map((g) => ({
      productId: g.productId,
      productTitle: g.productTitle ?? g.productId,
      reviewCount: g._count.id,
      avgRating: g._avg.rating ? Math.round(g._avg.rating * 10) / 10 : 0,
    }));
  },

  async getSourceBreakdown(shopDomain) {
    const grouped = await db.review.groupBy({
      by: ["source"],
      where: { shopDomain },
      _count: { source: true },
    });
    const map = Object.fromEntries(grouped.map((g) => [g.source, g._count.source]));
    return { organic: map.organic ?? 0, email: map.email ?? 0, import: map.import ?? 0 };
  },

  async getRecentActivityCounts(shopDomain) {
    const now = new Date();
    const d7 = new Date(now - 7 * 24 * 60 * 60 * 1000);
    const d14 = new Date(now - 14 * 24 * 60 * 60 * 1000);
    const [current, previous] = await Promise.all([
      db.review.count({ where: { shopDomain, createdAt: { gte: d7 } } }),
      db.review.count({ where: { shopDomain, createdAt: { gte: d14, lt: d7 } } }),
    ]);
    return { current, previous, delta: current - previous };
  },
};
