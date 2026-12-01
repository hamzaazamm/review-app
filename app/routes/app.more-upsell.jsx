import AppPromoCard from "@/components/common/AppPromoCard";
import { authenticate } from "@/shopify.server";
import { PUBLIC_PATHS } from "@/utils/constants/paths";
import { UPSELL_APPS } from "@/utils/constants/upsell-apps";
import { TitleBar } from "@shopify/app-bridge-react";
import { BlockStack, Box, InlineStack, Layout, Link, Page, Text } from "@shopify/polaris";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { useLoaderData } from "react-router";

function TitleBarButton(props) {
  return <button {...props} />;
}

export const loader = async ({ request }) => {
  await authenticate.admin(request);
  const url = new URL(request.url);

  return {
    moreUpsellDocsUrl: `${url.origin}${PUBLIC_PATHS.docs}`,
  };
};

export default function MoreUpsellPage() {
  const { moreUpsellDocsUrl } = useLoaderData();

  const openPublicRoute = (path) => {
    window.open(path, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <TitleBar title="More upsell apps">
        <TitleBarButton icon="book" onClick={() => openPublicRoute(moreUpsellDocsUrl)}>
          Doc
        </TitleBarButton>
      </TitleBar>
      <Page>
        <Layout>
          <Layout.Section>
            <BlockStack gap="600" inlineAlign="stretch">
              {UPSELL_APPS.map((app) => (
                <AppPromoCard key={app.name} app={app} />
              ))}
              <Box paddingBlockEnd="600">
                <InlineStack align="center">
                  <Text as="p" variant="bodyMd" >
                    Need help choosing an upsell app?{" "}
                    <Link url={moreUpsellDocsUrl} external>
                      View the help guide
                    </Link>
                  </Text>
                </InlineStack>
              </Box>
            </BlockStack>
          </Layout.Section>
        </Layout>
      </Page>

    </>
  );
}

export const headers = (headersArgs) => boundary.headers(headersArgs);
