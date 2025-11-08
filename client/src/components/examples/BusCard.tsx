import BusCard, { BusData } from '../BusCard';

export default function BusCardExample() {
  const bus: BusData = {
    operator: "VRL Travels",
    from: "Bangalore",
    to: "Goa",
    departure: "22:30",
    arrival: "08:45",
    duration: "10h 15m",
    type: "Sleeper AC",
    price: "₹1,200",
    seatsAvailable: 12,
    bookingUrl: "https://www.redbus.in"
  };
  
  return (
    <div className="p-6 max-w-2xl">
      <BusCard bus={bus} />
    </div>
  );
}
