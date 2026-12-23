function calculateRoomCost(pricePerNight: number, nights: number = 1): number { return pricePerNight * nights; }
function calculateFinalCost(roomCost: number, discountPercent: number = 0): number { return roomCost - roomCost * discountPercent / 100; }
function displayBooking(name: string, room: string, price: number, nights: number = 1, discount: number = 0, specialRequest?: string): void {
    const total = calculateFinalCost(calculateRoomCost(price, nights), discount);
    console.log(`Customer: ${name}`);
    console.log(`Room: ${room}`);
    console.log(`Nights: ${nights}`);
    console.log(`Final cost: Rs. ${total}`);
    console.log(`Special request: ${specialRequest ?? "None"}`);
}
displayBooking("Pawan", "Deluxe", 8000, 3, 10);
displayBooking("Kamal", "Standard", 5000);
export {};
