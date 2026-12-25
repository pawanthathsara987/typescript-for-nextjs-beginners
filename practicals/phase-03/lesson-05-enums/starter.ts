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
// TODO: Define displayOrder and getOrderStatus.
// TODO: Create and display three sample orders.
export {};
