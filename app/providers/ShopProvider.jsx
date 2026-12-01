import { ShopContext } from "@/contexts/ShopContext";
import PropTypes from "prop-types";

export function ShopProvider({ shop, children }) {
    return (
        <ShopContext.Provider value={shop}>
            {children}
        </ShopContext.Provider>
    );
}

ShopProvider.propTypes = {
    shop: PropTypes.object,
    children: PropTypes.node.isRequired,
};
