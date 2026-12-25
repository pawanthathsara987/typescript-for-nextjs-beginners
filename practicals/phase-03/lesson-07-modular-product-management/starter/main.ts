import config from "./config";
import type { Product } from "./types/product";
import { getAllProducts, getProductById, getAvailableProducts } from "./services/productService";
import { calculateTotal, calculateDiscount, calculateFinalPrice } from "./utils/priceCalculator";

// TODO: Display app config, all products, lookup id 2 and missing id 99,
// available products, response details and price calculations for two laptops.
console.log(config.appName);
