interface Product { readonly id: number; name: string; price: number; category: string; description?: string; discount?: number; inStock: boolean; }
function calculateFinalPrice(p: Product): number {
    const discount = p.discount ?? 0;
    return p.price - p.price * discount / 100;
}
function getDescription(p: Product): string { return p.description ?? "Not provided"; }
const products: Product[] = [
    { id: 101, name: "Wireless Headphones", price: 150, category: "Electronics", description: "Noise cancellation", discount: 10, inStock: true },
    { id: 102, name: "Smartwatch", price: 200, category: "Wearables", inStock: false }
];
products.forEach(p => {
    console.log(`${p.name}: ${getDescription(p)}`);
    console.log(`Final price: $${calculateFinalPrice(p)}`);
});
export {};
