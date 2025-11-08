import HotelCard, { HotelData } from '../HotelCard';
import hotelImage from '@assets/generated_images/Luxury_hotel_room_interior_f4d69fff.png';

export default function HotelCardExample() {
  const hotel: HotelData = {
    name: "Grand Coastal Resort",
    location: "Candolim Beach, Goa",
    rating: 4.5,
    price: "₹2,850",
    amenities: ['wifi', 'breakfast', 'pool', 'spa'],
    image: hotelImage,
    bookingUrl: "https://www.goibibo.com"
  };
  
  return (
    <div className="p-6 max-w-md">
      <HotelCard hotel={hotel} />
    </div>
  );
}
