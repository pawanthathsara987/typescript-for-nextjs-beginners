type PaymentStatus = "Pending" | "Success" | "Failed" | "Refunded";
type PaymentMethod = "Card" | "BankTransfer" | "CashOnDelivery";
type PaymentDetails = { paymentId: string; amount: number; method: PaymentMethod; };
type TransactionDetails = { transactionId: string; status: PaymentStatus; transactionDate: string; };
type Payment = PaymentDetails & TransactionDetails;
const isPaymentSuccessful = (p: Payment): boolean => p.status === "Success";
const calculateRefund = (p: Payment): number => isPaymentSuccessful(p) ? p.amount * 0.9 : 0;
function displayPayment(p: Payment): void {
    console.log(`Payment ID: ${p.paymentId}`);
    console.log(`Status: ${p.status}`);
    console.log(`Successful: ${isPaymentSuccessful(p) ? "Yes" : "No"}`);
    if (isPaymentSuccessful(p)) console.log(`Refund: Rs. ${calculateRefund(p)}`);
}
const payments: Payment[] = [
    { paymentId: "PAY-001", amount: 15000, method: "Card", transactionId: "TXN-001", status: "Success", transactionDate: "2026-06-15" },
    { paymentId: "PAY-002", amount: 8500, method: "BankTransfer", transactionId: "TXN-002", status: "Pending", transactionDate: "2026-06-16" },
    { paymentId: "PAY-003", amount: 5000, method: "CashOnDelivery", transactionId: "TXN-003", status: "Failed", transactionDate: "2026-06-17" }
];
payments.forEach(displayPayment);
export {};
