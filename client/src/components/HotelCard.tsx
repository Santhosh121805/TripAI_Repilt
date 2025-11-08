import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, Wifi, Coffee, ExternalLink } from "lucide-react";

export interface HotelData {
  name: string;
  location: string;
  rating: number;
  price: string;
  amenities: string[];
  image: string;
  bookingUrl: string;
}

interface HotelCardProps {
  hotel: HotelData;
}

export default function HotelCard({ hotel }: HotelCardProps) {
  const handleBook = () => {
    // todo: remove mock functionality - Open actual Goibibo hotel booking page
    const bookingUrl = `https://www.goibibo.com/hotels/hotels-in-${hotel.location.toLowerCase().replace(/ /g, '-')}/`;
    window.open(bookingUrl, '_blank');
    console.log('Booking hotel:', hotel.name);
  };

  return (
    <Card className="overflow-hidden hover-elevate" data-testid="card-hotel">
      <div className="aspect-video w-full overflow-hidden">
        <img 
          src={hotel.image} 
          alt={hotel.name}
          className="h-full w-full object-cover"
        />
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-1">{hotel.name}</h3>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{hotel.location}</span>
            </div>
          </div>
          
          <Badge variant="secondary" className="gap-1">
            <Star className="h-3 w-3 fill-current" />
            {hotel.rating}
          </Badge>
        </div>
        
        <div className="flex items-center gap-2 mb-4">
          {hotel.amenities.includes('wifi') && <Wifi className="h-4 w-4 text-muted-foreground" />}
          {hotel.amenities.includes('breakfast') && <Coffee className="h-4 w-4 text-muted-foreground" />}
          <span className="text-xs text-muted-foreground">
            {hotel.amenities.length} amenities
          </span>
        </div>
        
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-2xl font-bold text-primary">{hotel.price}</div>
            <div className="text-xs text-muted-foreground">per night</div>
          </div>
          
          <Button 
            className="gap-2"
            onClick={handleBook}
            data-testid="button-book-hotel"
          >
            Book Now
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
