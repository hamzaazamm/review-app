import {
  ChartFunnelIcon,
  ColorIcon,
  PackageIcon,
} from "@shopify/polaris-icons";

export const UPSELL_APPS = [
  {
    name: "Spark Bundles App & Upsells",
    logo: "/Marketing/Spark%20Bundles%20and%20Upsells%20App/logo.png",
    slides: [
      "/Marketing/Spark%20Bundles%20and%20Upsells%20App/1.png",
      "/Marketing/Spark%20Bundles%20and%20Upsells%20App/2.png",
      "/Marketing/Spark%20Bundles%20and%20Upsells%20App/3.png",
      "/Marketing/Spark%20Bundles%20and%20Upsells%20App/4.png",
      "/Marketing/Spark%20Bundles%20and%20Upsells%20App/5.png",
    ],
    features: [
      { icon: PackageIcon, title: "Product Bundles", description: "Create bundle offers with quantity discounts and custom pricing to increase order value." },
      { icon: ChartFunnelIcon, title: "Smart Upsells", description: "Show targeted upsell offers based on cart contents and customer behaviour." },
      { icon: ColorIcon, title: "Full Customisation", description: "Style every element of your bundle pages to match your store's look and feel." },
    ],
    ctaUrl: "https://apps.shopify.com/ninebundles?search_id=bc3568a4-a55c-4085-bf10-e45fba071a94&surface_detail=Spark+Bundles+and+Upsells&surface_inter_position=1&surface_intra_position=5&surface_type=search",
  },
  {
    name: "Slidecart AI Drawer",
    logo: "/Marketing/SlideCart%20AI%20Drawer%20App/logo.png",
    slides: [
      "/Marketing/SlideCart%20AI%20Drawer%20App/feature%20images.png",
      "/Marketing/SlideCart%20AI%20Drawer%20App/upsell.png",
      "/Marketing/SlideCart%20AI%20Drawer%20App/Timer.png",
      "/Marketing/SlideCart%20AI%20Drawer%20App/trust%20badges.png",
      "/Marketing/SlideCart%20AI%20Drawer%20App/footer.png",
    ],
    features: [
      { icon: PackageIcon, title: "AI Cart Drawer", description: "Upgrade the default cart with a conversion-focused drawer built for faster checkout decisions." },
      { icon: ChartFunnelIcon, title: "Cart Upsells", description: "Recommend relevant products, add-ons, and offers directly inside the cart drawer." },
      { icon: ColorIcon, title: "Conversion Elements", description: "Add timers, trust badges, footer content, and branded styling to match your store." },
    ],
    ctaUrl: "https://apps.shopify.com/cart-upsell-3?surface_intra_position=2&surface_type=partners&surface_version=simplified",
  },
  {
    name: "Spark Post Purchase Upsell",
    logo: "/Marketing/Spark%20Post%20Purchase%20Upsell%20App/logo.png",
    slides: [
      "/Marketing/Spark%20Post%20Purchase%20Upsell%20App/Dashboard.png",
      "/Marketing/Spark%20Post%20Purchase%20Upsell%20App/Offer%20Builder.png",
      "/Marketing/Spark%20Post%20Purchase%20Upsell%20App/Funnel%20Builder.png",
      "/Marketing/Spark%20Post%20Purchase%20Upsell%20App/Analytics.png",
    ],
    features: [
      { icon: PackageIcon, title: "Post-purchase Offers", description: "Show targeted upsell offers immediately after checkout." },
      { icon: ChartFunnelIcon, title: "Funnel Builder", description: "Create smart offer paths based on products, orders, and customer behaviour." },
      { icon: ColorIcon, title: "Brand Customisation", description: "Design every offer page to match your store's look and feel." },
    ],
    ctaUrl: "https://apps.shopify.com/spark-post-purchase-upsell",
  },
];
