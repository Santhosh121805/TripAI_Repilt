import TrainCard, { TrainData } from '../TrainCard';

export default function TrainCardExample() {
  const train: TrainData = {
    name: "Rajdhani Express",
    number: "12951",
    from: "Mumbai Central",
    to: "New Delhi",
    departure: "16:55",
    arrival: "08:35",
    duration: "15h 40m",
    class: "3AC",
    availability: "Available",
    bookingUrl: "https://www.irctc.co.in"
  };
  
  return (
    <div className="p-6 max-w-2xl">
      <TrainCard train={train} />
    </div>
  );
}
