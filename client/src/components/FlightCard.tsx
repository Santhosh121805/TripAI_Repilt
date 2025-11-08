import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plane, Clock, ExternalLink } from "lucide-react";

export interface FlightData {
  airline: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  duration: string;
  price: string;
  stops: number;
  bookingUrl: string;
}

interface FlightCardProps {
  flight: FlightData;
}

export default function FlightCard({ flight }: FlightCardProps) {
  const handleBook = () => {
    // todo: remove mock functionality - Open actual MakeMyTrip flight booking page
    const bookingUrl = `https://www.makemytrip.com/flight/search?itinerary=${flight.from}-${flight.to}-${new Date().toISOString().split('T')[0]}&tripType=O&paxType=A-1_C-0_I-0&intl=false&cabinClass=E`;
    window.open(bookingUrl, '_blank');
    console.log('Booking flight:', flight.airline);
  };

  return (
    <Card className="p-6 hover-elevate" data-testid="card-flight">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Plane className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-lg">{flight.airline}</h3>
            </div>
            
            <div className="flex items-center gap-3 text-sm">
              <div className="flex flex-col">
                <span className="text-xl font-bold">{flight.departure}</span>
                <span className="text-muted-foreground">{flight.from}</span>
              </div>
              
              <div className="flex flex-col items-center px-4">
                <Clock className="h-4 w-4 text-muted-foreground mb-1" />
                <span className="text-xs text-muted-foreground">{flight.duration}</span>
              </div>
              
              <div className="flex flex-col">
                <span className="text-xl font-bold">{flight.arrival}</span>
                <span className="text-muted-foreground">{flight.to}</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">{flight.price}</div>
              <div className="text-xs text-muted-foreground">per person</div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between gap-4">
          <Badge variant="secondary" data-testid="badge-stops">
            {flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}
          </Badge>
          
          <Button 
            className="gap-2"
            onClick={handleBook}
            data-testid="button-book-flight"
          >
            Book on MakeMyTrip
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
