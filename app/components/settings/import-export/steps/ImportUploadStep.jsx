import { BlockStack, Button, DropZone, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function ImportUploadStep({
    templateHref,
    templateFileName,
    fileName,
    rowCount,
    fileError,
    hasHeaders,
    onDrop,
    onNext,
}) {
    return (
        <BlockStack gap="300">
            <InlineStack gap="200" blockAlign="center">
                <Text variant="bodySm" tone="subdued">
                    Need a template?
                </Text>
                <Button url={templateHref} download={templateFileName} size="slim">
                    Download CSV template
                </Button>
            </InlineStack>

            <BlockStack gap="200">
                <DropZone accept=".csv,text/csv" type="file" allowMultiple={false} onDrop={onDrop}>
                    <DropZone.FileUpload
                        actionTitle={fileName ? "Replace CSV file" : "Add CSV file"}
                        actionHint="or drop it here"
                    />
                </DropZone>
                {fileName && (
                    <Text variant="bodySm" tone="subdued">
                        {fileName} - {rowCount} row{rowCount !== 1 ? "s" : ""} detected
                    </Text>
                )}
                {fileError && (
                    <Text variant="bodySm" tone="critical">
                        {fileError}
                    </Text>
                )}
            </BlockStack>

            <InlineStack align="start">
                <Button variant="primary" disabled={!hasHeaders} onClick={onNext}>
                    Next: Map Columns
                </Button>
            </InlineStack>
        </BlockStack>
    );
}

ImportUploadStep.propTypes = {
    templateHref: PropTypes.string.isRequired,
    templateFileName: PropTypes.string.isRequired,
    fileName: PropTypes.string.isRequired,
    rowCount: PropTypes.number.isRequired,
    fileError: PropTypes.string.isRequired,
    hasHeaders: PropTypes.bool.isRequired,
    onDrop: PropTypes.func.isRequired,
    onNext: PropTypes.func.isRequired,
};

