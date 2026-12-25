import type { Product, ApiResponse } from "../types/product";

const products: Product[] = [
    { id: 1, name: "Laptop", price: 1000, category: "Electronics", inStock: true },
    { id: 2, name: "Book", price: 20, category: "Education", inStock: false },
    { id: 3, name: "Smartphone", price: 500, category: "Electronics", inStock: true }
];

const getAllProducts = (): ApiResponse<Product[]> => {
    return { success: true, data: products, message: "Products fetched successfully" };
};
const getProductById = (id: number): ApiResponse<Product | null> => {
    const product = products.find(p => p.id === id) ?? null;
    return {
        success: product !== null,
        data: product,
        message: product ? "Product fetched successfully" : "Product not found"
    };
};
const getAvailableProducts = (): ApiResponse<Product[]> => {
    return {
        success: true,
        data: products.filter(p => p.inStock),
        message: "Available products fetched successfully"
    };
};
export { getAllProducts, getProductById, getAvailableProducts };
