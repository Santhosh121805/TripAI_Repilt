import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Car, Clock, ExternalLink, Users } from "lucide-react";

export interface CabData {
  provider: string;
  vehicleType: string;
  from: string;
  to: string;
  eta: string;
  price: string;
  capacity: number;
  bookingUrl: string;
}

interface CabCardProps {
  cab: CabData;
}

export default function CabCard({ cab }: CabCardProps) {
  const handleBook = () => {
    // todo: remove mock functionality - Open actual Uber/OLA app or web booking
    const bookingUrl = cab.provider.toLowerCase() === 'uber' 
      ? 'https://m.uber.com/looking'
      : 'https://book.olacabs.com/';
    window.open(bookingUrl, '_blank');
    console.log('Booking cab:', cab.provider);
  };

  return (
    <Card className="p-6 hover-elevate" data-testid="card-cab">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Car className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-lg">{cab.provider}</h3>
            </div>
            
            <div className="space-y-2">
              <div className="text-sm">
                <span className="text-muted-foreground">From:</span>{" "}
                <span className="font-medium">{cab.from}</span>
              </div>
              <div className="text-sm">
                <span className="text-muted-foreground">To:</span>{" "}
                <span className="font-medium">{cab.to}</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">{cab.price}</div>
              <div className="text-xs text-muted-foreground">estimated</div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between gap-4">
          <div className="flex gap-2">
            <Badge variant="secondary">{cab.vehicleType}</Badge>
            <Badge variant="outline" className="gap-1">
              <Users className="h-3 w-3" />
              {cab.capacity}
            </Badge>
            <Badge variant="outline" className="gap-1">
              <Clock className="h-3 w-3" />
              {cab.eta}
            </Badge>
          </div>
          
          <Button 
            className="gap-2"
            onClick={handleBook}
            data-testid="button-book-cab"
          >
            Book Now
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
