type BookingStatus = "Pending" | "Confirmed" | "CheckedIn" | "CheckedOut" | "Cancelled";
type RoomType = "Standard" | "Deluxe" | "Suite";
type PaymentMethod = "Cash" | "Card" | "BankTransfer";
type Booking = { bookingId: string; customerName: string; roomType: RoomType; nights: number; pricePerNight: number; status: BookingStatus; paymentMethod: PaymentMethod; };
const calculateBookingTotal = (b: Booking): number => b.nights * b.pricePerNight;
function getStatusMessage(b: Booking): string {
    switch (b.status) {
        case "Pending": return "Waiting for confirmation";
        case "Confirmed": return "Booking confirmed";
        case "CheckedIn": return "Customer checked in";
        case "CheckedOut": return "Customer checked out";
        case "Cancelled": return "Booking cancelled";
    }
}
const bookings: Booking[] = [
    { bookingId: "BK-001", customerName: "Pawan", roomType: "Deluxe", nights: 3, pricePerNight: 8500, status: "Confirmed", paymentMethod: "Card" },
    { bookingId: "BK-002", customerName: "Kamal", roomType: "Standard", nights: 2, pricePerNight: 5000, status: "Pending", paymentMethod: "Cash" },
    { bookingId: "BK-003", customerName: "Nimal", roomType: "Suite", nights: 4, pricePerNight: 12000, status: "CheckedIn", paymentMethod: "BankTransfer" }
];
bookings.forEach(b => console.log(`${b.bookingId}: Rs. ${calculateBookingTotal(b)} – ${getStatusMessage(b)}`));
export {};
