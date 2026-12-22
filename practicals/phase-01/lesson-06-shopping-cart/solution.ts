const products: string[] = ["Laptop", "Mouse", "Keyboard"];
const prices: number[] = [150000, 3500, 8500];
console.log("Products:", products.join(", "));
products.push("Monitor");
prices.push(20000);
console.log("After push:", products.join(", "));
products.pop();
prices.pop();
console.log("After pop:", products.join(", "));
const discountedPrices = prices.map(price => price - price * 0.1);
const filteredPrices = prices.filter(price => price > 5000);
const student: [number, string] = [101, "Learner A"];
console.log("Discounted prices:", discountedPrices.join(", "));
console.log("Prices above 5000:", filteredPrices.join(", "));
console.log("Student ID:", student[0]);
console.log("Student Name:", student[1]);

export {};
