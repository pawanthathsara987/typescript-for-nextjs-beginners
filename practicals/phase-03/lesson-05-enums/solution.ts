enum OrderPriority { Low, Medium, High, Urgent }
enum OrderStatus {
    Pending = "PENDING", Processing = "PROCESSING", Shipped = "SHIPPED",
    Delivered = "DELIVERED", Cancelled = "CANCELLED"
}
enum PaymentMethod { Card = "CARD", BankTransfer = "BANK_TRANSFER", CashOnDelivery = "CASH_ON_DELIVERY" }
type Order = {
    id: number; customerName: string; total: number;
    priority: OrderPriority; status: OrderStatus; paymentMethod: PaymentMethod;
};
const displayOrder = (order: Order): void => {
    console.log("Order ID:", order.id);
    console.log("Customer Name:", order.customerName);
    console.log("Total:", order.total.toFixed(2));
    console.log("Priority:", OrderPriority[order.priority]);
    console.log("Status:", order.status);
    console.log("Payment Method:", order.paymentMethod);
};
const getOrderStatus = (status: OrderStatus): string => {
    switch (status) {
        case OrderStatus.Pending: return "Pending";
        case OrderStatus.Processing: return "Processing";
        case OrderStatus.Shipped: return "Shipped";
        case OrderStatus.Delivered: return "Delivered";
        case OrderStatus.Cancelled: return "Cancelled";
        default: return "Unknown Status";
    }
};
const orders: Order[] = [
    { id: 101, customerName: "John Doe", total: 250.75, priority: OrderPriority.High, status: OrderStatus.Processing, paymentMethod: PaymentMethod.Card },
    { id: 102, customerName: "Jane Smith", total: 150.50, priority: OrderPriority.Medium, status: OrderStatus.Shipped, paymentMethod: PaymentMethod.BankTransfer },
    { id: 103, customerName: "David", total: 3500, priority: OrderPriority.Low, status: OrderStatus.Pending, paymentMethod: PaymentMethod.CashOnDelivery }
];
orders.forEach(order => {
    displayOrder(order);
    console.log("Status message:", getOrderStatus(order.status));
});
export {};
