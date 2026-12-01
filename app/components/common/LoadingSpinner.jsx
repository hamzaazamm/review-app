import { Spinner } from "@shopify/polaris";

export function LoadingSpinner() {
    return (
        <div style={{ display: "flex", justifyContent: "center", padding: "40px 0" }}>
            <Spinner accessibilityLabel="Loading" size="large" />
        </div>
    );
}
