import config from "./config";
import type { Product } from "./types/product";
import { getAllProducts, getProductById, getAvailableProducts } from "./services/productService";
import { calculateTotal, calculateDiscount, calculateFinalPrice } from "./utils/priceCalculator";

const displayProduct = (product: Product): void => {
    console.log(product.name + ": " + config.currency + " " + product.price);
};
console.log(config.appName + " v" + config.version);
console.log("Currency:", config.currency);
console.log("Discount:", config.discount + "%");
const all = getAllProducts();
console.log("All products:");
all.data.forEach(displayProduct);
const found = getProductById(2);
console.log("Lookup ID 2:");
if (found.success && found.data !== null) displayProduct(found.data);
const missing = getProductById(99);
console.log("Lookup ID 99:", missing.message);
console.log("Lookup success:", missing.success);
const available = getAvailableProducts();
console.log("Available products:");
available.data.forEach(displayProduct);
console.log("Response success:", all.success);
console.log("Response message:", all.message);
console.log("Product count:", all.data.length);
const laptop = getProductById(1).data;
if (laptop !== null) {
    const quantity = 2;
    console.log("Subtotal:", calculateTotal(laptop.price, quantity));
    console.log("Unit discount:", calculateDiscount(laptop.price, config.discount));
    const finalPrice = calculateFinalPrice(laptop.price, config.discount);
    console.log("Final unit price:", finalPrice);
    console.log("Total payable:", calculateTotal(finalPrice, quantity));
}
