import { authenticate } from "@/shopify.server";
import db from "@/db.server";

export const action = async ({ request }) => {
  const { shop, session, topic } = await authenticate.webhook(request);

  console.log(`Received ${topic} webhook for ${shop}`);

  await Promise.all([
    session ? db.session.deleteMany({ where: { shop } }) : Promise.resolve(),
    db.shop.updateMany({
      where: { shopDomain: shop },
      data: { uninstalledAt: new Date() },
    }),
  ]);

  return new Response();
};
