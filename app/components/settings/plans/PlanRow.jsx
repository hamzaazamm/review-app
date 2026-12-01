import { Box } from "@shopify/polaris";
import PropTypes from "prop-types";

const COL_TEMPLATE = "1fr 220px 240px";

export default function PlanRow({ children, background, paddingBlock }) {
    return (
        <Box background={background} paddingInline="400" paddingBlock={paddingBlock ?? "300"}>
            <div style={{ display: "grid", gridTemplateColumns: COL_TEMPLATE, gap: "1.6rem", alignItems: "center" }}>
                {children}
            </div>
        </Box>
    );
}

PlanRow.propTypes = {
    children: PropTypes.node.isRequired,
    background: PropTypes.string,
    paddingBlock: PropTypes.string,
};
