const calculateTotal = (price: number, quantity: number): number => {
    return price * quantity;
};
const calculateDiscount = (price: number, percentage: number): number => {
    return (price * percentage) / 100;
};
const calculateFinalPrice = (price: number, percentage: number): number => {
    return price - calculateDiscount(price, percentage);
};
export { calculateTotal, calculateDiscount, calculateFinalPrice };
