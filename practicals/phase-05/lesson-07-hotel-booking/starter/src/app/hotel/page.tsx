import BookingCalculator from "@/components/BookingCalculator";
// TODO: Define Room type and room data. Display every field.
export default function HotelPage() {
  return <main><h1>Hotel Booking</h1>{/* TODO: Pass the room price to BookingCalculator. */}<BookingCalculator pricePerNight={0} /></main>;
}
