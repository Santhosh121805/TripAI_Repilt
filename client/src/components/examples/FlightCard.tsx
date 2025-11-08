import FlightCard, { FlightData } from '../FlightCard';

export default function FlightCardExample() {
  const flight: FlightData = {
    airline: "IndiGo",
    from: "Mumbai (BOM)",
    to: "Delhi (DEL)",
    departure: "06:00 AM",
    arrival: "08:15 AM",
    duration: "2h 15m",
    price: "₹3,450",
    stops: 0,
    bookingUrl: "https://www.makemytrip.com"
  };
  
  return (
    <div className="p-6 max-w-2xl">
      <FlightCard flight={flight} />
    </div>
  );
}
