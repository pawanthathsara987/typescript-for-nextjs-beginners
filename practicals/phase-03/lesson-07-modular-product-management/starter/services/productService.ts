import type { Product, ApiResponse } from "../types/product";

const products: Product[] = [
    { id: 1, name: "Laptop", price: 1000, category: "Electronics", inStock: true },
    { id: 2, name: "Book", price: 20, category: "Education", inStock: false },
    { id: 3, name: "Smartphone", price: 500, category: "Electronics", inStock: true }
];

// TODO: Return actual product data, find by id and filter available products.
const getAllProducts = (): ApiResponse<Product[]> => {
    return { success: false, data: [], message: "TODO" };
};
const getProductById = (id: number): ApiResponse<Product | null> => {
    return { success: false, data: null, message: "TODO" };
};
const getAvailableProducts = (): ApiResponse<Product[]> => {
    return { success: false, data: [], message: "TODO" };
};
export { getAllProducts, getProductById, getAvailableProducts };
