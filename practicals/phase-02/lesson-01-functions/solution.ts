type FoodOrder = { foodName: string; price: number; quantity: number; discount: number; deliveryFee: number; };
function calculateSubtotal(price: number, quantity: number): number { return price * quantity; }
function calculateDiscount(subtotal: number, percent: number): number { return subtotal * percent / 100; }
function calculateFinalTotal(subtotal: number, discount: number, delivery: number): number { return subtotal - discount + delivery; }
function displayOrder(order: FoodOrder): void {
    const subtotal = calculateSubtotal(order.price, order.quantity);
    const discount = calculateDiscount(subtotal, order.discount);
    console.log(`Food: ${order.foodName}`);
    console.log(`Subtotal: Rs. ${subtotal}`);
    console.log(`Discount: Rs. ${discount}`);
    console.log(`Final total: Rs. ${calculateFinalTotal(subtotal, discount, order.deliveryFee)}`);
}
displayOrder({ foodName: "Chicken Fried Rice", price: 850, quantity: 3, discount: 10, deliveryFee: 200 });
export {};
