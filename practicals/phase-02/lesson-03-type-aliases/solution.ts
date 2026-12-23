type Product = { id: number; name: string; price: number; inStock: boolean; };
type ProductState = "Available" | "OutOfStock" | "Discontinued";
type ProductList = Product[];
type ProductPriceCalculator = (price: number, discount: number) => number;
const discountedPrice: ProductPriceCalculator = (price, discount) => price - price * discount / 100;
function getStatus(product: Product): ProductState {
    if (product.price <= 0) return "Discontinued";
    return product.inStock ? "Available" : "OutOfStock";
}
const products: ProductList = [
    { id: 1, name: "Laptop", price: 150000, inStock: true },
    { id: 2, name: "Mouse", price: 3500, inStock: false }
];
products.forEach(p => console.log(`${p.name}: ${getStatus(p)}; discounted price: Rs. ${discountedPrice(p.price, 10)}`));
export {};
