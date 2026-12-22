type Room = {
    roomId: number;
    roomName: string;
    pricePerNight: number;
    isAvailable: boolean;
    description?: string;
};
interface Guest {
    guestId: number;
    guestName: string;
    email: string;
    phone?: string;
    address: { city: string; country: string };
}
const room: Room = {
    roomId: 101, roomName: "Deluxe Room", pricePerNight: 8500, isAvailable: true
};
const guest: Guest = {
    guestId: 501, guestName: "Guest A", email: "guest@example.com",
    address: { city: "Matara", country: "Sri Lanka" }
};
console.log("Room:", room.roomName);
console.log("Price per night:", room.pricePerNight);
console.log("Available:", room.isAvailable);
console.log("Guest ID:", guest.guestId);
console.log("Guest:", guest.guestName);
console.log("Email:", guest.email);
console.log("City:", guest.address.city);
console.log("Country:", guest.address.country);
if (guest.phone) console.log("Phone:", guest.phone);

export {};
