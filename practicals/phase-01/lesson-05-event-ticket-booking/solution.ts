const eventName = "Tech Conference 2027";
const ticketPrice = 2500;
const quantity = 4;
const discountPercentage = 10;
const isBookingOpen = true;
const customerName: string = "Learner A";
let bookingReference: string | null = null;
function calculateBookingTotal(price: number, quantity: number, discount: number) {
    const subtotal = price * quantity;
    const discountAmount = subtotal * discount / 100;
    return subtotal - discountAmount;
}
const finalPrice = calculateBookingTotal(ticketPrice, quantity, discountPercentage);
bookingReference = "BK001";
console.log("Event:", eventName);
console.log("Customer:", customerName);
console.log("Ticket price:", ticketPrice);
console.log("Quantity:", quantity);
console.log("Discount:", discountPercentage);
console.log("Booking open:", isBookingOpen);
console.log("Reference:", bookingReference);
console.log("Final price:", finalPrice);

export {};
