import { UpgradeModal } from "@/components/common";
import { IMPORT_UPGRADE_FEATURES } from "@/utils/constants/import";
import { APP_PATHS } from "@/utils/constants/paths";
import { BlockStack, Card, Page, Text, TextField } from "@shopify/polaris";
import PropTypes from "prop-types";
import { useCallback, useMemo, useState } from "react";
import { useFetcher, useNavigate } from "react-router";
import ImportAppRow from "./components/ImportAppRow";
import ImportAppModal from "./ImportAppModal";
import { REVIEW_APPS, getImportAppConfig } from "./importApps.config";

export default function ImportAppsHub({ canImportExport }) {
  const navigate = useNavigate();
  const fetcher = useFetcher();
  const [query, setQuery] = useState("");
  const [activeAppKey, setActiveAppKey] = useState("judgeme");
  const [modalOpen, setModalOpen] = useState(false);
  const [upgradeFeature, setUpgradeFeature] = useState(null);

  const activeApp = getImportAppConfig(activeAppKey);
  const resultIntent = `import_${activeApp.key}`;
  const result = fetcher.data?.intent === resultIntent ? fetcher.data : null;

  const filteredApps = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return REVIEW_APPS;
    return REVIEW_APPS.filter((app) => app.name.toLowerCase().includes(needle));
  }, [query]);

  const openImportModal = useCallback((appKey) => {
    if (!canImportExport) {
      setUpgradeFeature(IMPORT_UPGRADE_FEATURES.REVIEW_APP);
      return;
    }
    setActiveAppKey(appKey);
    setModalOpen(true);
  }, [canImportExport]);

  return (
    <Page
      title="Import from review apps"
      backAction={{
        content: "Import reviews",
        onAction: () => navigate(APP_PATHS.settingsImportReviews),
      }}
    >
      <BlockStack gap="400">
        <Card>
          <BlockStack gap="400">
            <BlockStack gap="100">
              <Text variant="headingMd" fontWeight="semibold">
                Import from a review app CSV
              </Text>
              <Text variant="bodySm" tone="subdued">
                Export reviews from your current review app, then import the CSV here.
              </Text>
            </BlockStack>
            <TextField
              label="Search app"
              value={query}
              onChange={setQuery}
              placeholder="Search app"
              autoComplete="off"
            />
            <BlockStack gap="200">
              {filteredApps.map((app) => (
                <ImportAppRow
                  key={app.key}
                  app={app}
                  onImport={openImportModal}
                />
              ))}
            </BlockStack>
          </BlockStack>
        </Card>
      </BlockStack>
      <ImportAppModal
        activeApp={activeApp}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        fetcher={fetcher}
        result={result}
      />
      <UpgradeModal
        open={Boolean(upgradeFeature)}
        feature={upgradeFeature ?? IMPORT_UPGRADE_FEATURES.REVIEW_APP}
        onClose={() => setUpgradeFeature(null)}
      />
    </Page>
  );
}

ImportAppsHub.propTypes = {
  canImportExport: PropTypes.bool.isRequired,
};
