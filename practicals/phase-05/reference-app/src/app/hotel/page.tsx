import BookingCalculator from "@/components/BookingCalculator";

type Room = { id: number; name: string; pricePerNight: number; capacity: number; description: string };
const room: Room = { id: 1, name: "Deluxe Room", pricePerNight: 12000, capacity: 2, description: "Comfortable room with sea view" };

export default function HotelPage() {
  return (
    <main className="max-w-lg mx-auto space-y-3">
      <h1 className="text-2xl font-bold">{room.name}</h1>
      <p>{room.description}</p>
      <p>Room ID: {room.id}</p>
      <p>Capacity: {room.capacity} guests</p>
      <p>LKR {room.pricePerNight.toLocaleString("en-LK")} per night</p>
      <BookingCalculator pricePerNight={room.pricePerNight} />
    </main>
  );
}
