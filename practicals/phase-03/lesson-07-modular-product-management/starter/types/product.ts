type Product = {
    id: number;
    name: string;
    price: number;
    category: string;
    inStock: boolean;
};
type ApiResponse<T> = {
    success: boolean;
    data: T;
    message: string;
};
export type { Product, ApiResponse };
