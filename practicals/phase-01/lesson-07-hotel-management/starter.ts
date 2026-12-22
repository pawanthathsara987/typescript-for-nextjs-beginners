// Complete the TODOs before checking solution.ts.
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
// TODO: Create typed room and guest objects.
// TODO: Read and print properties; check optional phone.

export {};
