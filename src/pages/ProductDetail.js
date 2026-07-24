import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useParams } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
const ProductDetail = () => {
    const { slug } = useParams();
    return (_jsx(Layout, { children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12", children: _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-12", children: [_jsx("div", { className: "bg-secondary rounded-lg h-96 flex items-center justify-center text-muted-foreground", children: "Product Image" }), _jsxs("div", { children: [_jsxs("h1", { className: "text-3xl font-bold mb-4", children: ["Product: ", slug] }), _jsx("p", { className: "text-xl font-semibold mb-4", children: "$99.99" }), _jsx("p", { className: "text-muted-foreground mb-6", children: "Product description goes here" }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "flex gap-4 items-center", children: [_jsx("label", { className: "text-sm font-medium", children: "Quantity:" }), _jsx("input", { type: "number", defaultValue: "1", min: "1", className: "w-20 px-3 py-2 border border-border rounded-lg" })] }), _jsx("button", { className: "w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition font-semibold", children: "Add to Cart" })] })] })] }) }) }));
};
export default ProductDetail;
