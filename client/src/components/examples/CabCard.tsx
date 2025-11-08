import CabCard, { CabData } from '../CabCard';

export default function CabCardExample() {
  const cab: CabData = {
    provider: "Uber",
    vehicleType: "UberGo",
    from: "Airport",
    to: "MG Road",
    eta: "5 min",
    price: "₹250",
    capacity: 4,
    bookingUrl: "https://www.uber.com"
  };
  
  return (
    <div className="p-6 max-w-xl">
      <CabCard cab={cab} />
    </div>
  );
}
