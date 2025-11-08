import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bus, Clock, ExternalLink } from "lucide-react";

export interface BusData {
  operator: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  duration: string;
  type: string;
  price: string;
  seatsAvailable: number;
  bookingUrl: string;
}

interface BusCardProps {
  bus: BusData;
}

export default function BusCard({ bus }: BusCardProps) {
  const handleBook = () => {
    // todo: remove mock functionality - Open actual RedBus booking page with route
    const bookingUrl = `https://www.redbus.in/bus-tickets/${bus.from.toLowerCase().replace(/ /g, '-')}-to-${bus.to.toLowerCase().replace(/ /g, '-')}`;
    window.open(bookingUrl, '_blank');
    console.log('Booking bus:', bus.operator);
  };

  return (
    <Card className="p-6 hover-elevate" data-testid="card-bus">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Bus className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-lg">{bus.operator}</h3>
            </div>
            
            <div className="flex items-center gap-3 text-sm">
              <div className="flex flex-col">
                <span className="text-xl font-bold">{bus.departure}</span>
                <span className="text-muted-foreground">{bus.from}</span>
              </div>
              
              <div className="flex flex-col items-center px-4">
                <Clock className="h-4 w-4 text-muted-foreground mb-1" />
                <span className="text-xs text-muted-foreground">{bus.duration}</span>
              </div>
              
              <div className="flex flex-col">
                <span className="text-xl font-bold">{bus.arrival}</span>
                <span className="text-muted-foreground">{bus.to}</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">{bus.price}</div>
              <div className="text-xs text-muted-foreground">per seat</div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between gap-4">
          <div className="flex gap-2">
            <Badge variant="secondary">{bus.type}</Badge>
            <Badge variant="outline" data-testid="badge-seats">
              {bus.seatsAvailable} seats left
            </Badge>
          </div>
          
          <Button 
            className="gap-2"
            onClick={handleBook}
            data-testid="button-book-bus"
          >
            Book on RedBus
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
