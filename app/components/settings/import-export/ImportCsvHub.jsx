import { APP_PATHS } from "@/utils/constants/paths";
import { BlockStack, Page } from "@shopify/polaris";
import PropTypes from "prop-types";
import { useFetcher, useNavigate } from "react-router";
import ImportCard from "./ImportCard";

export default function ImportCsvHub({ canImportExport }) {
  const importFetcher = useFetcher();
  const navigate = useNavigate();

  return (
    <Page
      title="Import Reviews"
      backAction={{
        content: "Import reviews",
        onAction: () => navigate(APP_PATHS.settingsImportReviews),
      }}
    >
      <BlockStack gap="500">
        <ImportCard fetcher={importFetcher} canImportExport={canImportExport} />
      </BlockStack>
    </Page>
  );
}

ImportCsvHub.propTypes = {
  canImportExport: PropTypes.bool.isRequired,
};
