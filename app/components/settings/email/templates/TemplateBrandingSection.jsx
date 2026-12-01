import { ColorField } from "@/components/common/ColorField";
import InfoTooltip from "@/components/common/InfoTooltip";
import { EMAIL_SETTINGS_INTENTS } from "@/utils/constants/emails";
import { Banner, BlockStack, Box, Button, InlineStack, Text, TextField } from "@shopify/polaris";
import { UploadIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";
import { useCallback, useEffect, useRef, useState } from "react";
import { useFetcher } from "react-router";

export default function TemplateBrandingSection({
  logoUrl,
  primaryColor,
  onLogoUrlChange,
  onPrimaryColorChange,
}) {
  const fetcher = useFetcher();
  const fileInputRef = useRef(null);
  const pendingFileRef = useRef(null);
  const [uploadError, setUploadError] = useState(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [s3Uploading, setS3Uploading] = useState(false);

  const isRequestingUrl = fetcher.state === "submitting";
  const uploading = isRequestingUrl || s3Uploading;

  const handleFileChange = useCallback((e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError(null);
    pendingFileRef.current = file;

    const fd = new FormData();
    fd.append("intent", EMAIL_SETTINGS_INTENTS.GET_UPLOAD_URL);
    fd.append("filename", file.name);
    fd.append("mimeType", file.type);
    fd.append("fileSize", String(file.size));

    fetcher.submit(fd, { method: "POST" });
    e.target.value = "";
  }, [fetcher]);

  // When the server returns the presigned URL, upload to S3 directly
  useEffect(() => {
    const data = fetcher.data;
    if (!data?.success || data.intent !== EMAIL_SETTINGS_INTENTS.GET_UPLOAD_URL) return;
    if (!pendingFileRef.current) return;

    const file = pendingFileRef.current;
    pendingFileRef.current = null;
    setS3Uploading(true);

    const uploadForm = new FormData();
    data.parameters.forEach(({ name, value }) => uploadForm.append(name, value));
    uploadForm.append("file", file);

    fetch(data.url, { method: "POST", body: uploadForm })
      .then((res) => {
        if (res.ok) {
          onLogoUrlChange(data.resourceUrl);
          setUploadSuccess(true);
          setTimeout(() => setUploadSuccess(false), 3000);
        } else {
          setUploadError("Upload failed. Please try again.");
        }
      })
      .catch(() => setUploadError("Upload failed. Please check your connection."))
      .finally(() => setS3Uploading(false));
  }, [fetcher.data, onLogoUrlChange]);

  // Show server-side error from GET_UPLOAD_URL intent
  useEffect(() => {
    if (fetcher.data?.error && fetcher.data?.intent === EMAIL_SETTINGS_INTENTS.GET_UPLOAD_URL) {
      setUploadError(fetcher.data.error);
      pendingFileRef.current = null;
    }
  }, [fetcher.data]);

  return (
    <BlockStack gap="200">
      <InlineStack gap="100" blockAlign="center">
        <Text variant="headingSm" fontWeight="semibold">Branding</Text>
        <InfoTooltip content="Logo and brand color apply to all email templates." />
      </InlineStack>

      <TextField
        label="Logo URL"
        value={logoUrl}
        onChange={onLogoUrlChange}
        placeholder="https://yourstore.com/logo.png"
        autoComplete="off"
        connectedRight={
          <Box paddingInlineStart="150">
            <Button
              icon={UploadIcon}
              size="slim"
              loading={uploading}
              onClick={() => fileInputRef.current?.click()}
              accessibilityLabel="Upload logo"
            >
              Upload
            </Button>
          </Box>
        }
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/gif,image/webp,image/svg+xml"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

      {uploadSuccess && (
        <Banner tone="success" onDismiss={() => setUploadSuccess(false)}>
          Logo uploaded successfully.
        </Banner>
      )}

      {uploadError && (
        <Banner tone="critical" onDismiss={() => setUploadError(null)}>
          {uploadError}
        </Banner>
      )}

      <ColorField
        label="Brand color"
        value={primaryColor}
        onChange={onPrimaryColorChange}
      />
    </BlockStack>
  );
}

TemplateBrandingSection.propTypes = {
  logoUrl: PropTypes.string.isRequired,
  primaryColor: PropTypes.string.isRequired,
  onLogoUrlChange: PropTypes.func.isRequired,
  onPrimaryColorChange: PropTypes.func.isRequired,
};
