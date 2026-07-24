import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Layout from '../components/Layout/Layout';
const ProductList = () => {
    return (_jsx(Layout, { children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12", children: [_jsx("h1", { className: "text-3xl font-bold mb-8", children: "Products" }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-6", children: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => (_jsxs("div", { className: "bg-secondary rounded-lg p-4 hover:shadow-lg transition", children: [_jsx("div", { className: "w-full h-40 bg-muted rounded mb-4 flex items-center justify-center text-muted-foreground", children: "Product Image" }), _jsxs("h3", { className: "font-semibold mb-2", children: ["Product ", i] }), _jsx("p", { className: "text-muted-foreground text-sm mb-4", children: "$99.99" }), _jsx("button", { className: "w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition text-sm", children: "Add to Cart" })] }, i))) })] }) }));
};
export default ProductList;
