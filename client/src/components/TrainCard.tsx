import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Train, Clock, ExternalLink } from "lucide-react";

export interface TrainData {
  name: string;
  number: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  duration: string;
  class: string;
  availability: string;
  bookingUrl: string;
}

interface TrainCardProps {
  train: TrainData;
}

export default function TrainCard({ train }: TrainCardProps) {
  const handleBook = () => {
    // todo: remove mock functionality - Open actual IRCTC booking page with train number
    const bookingUrl = `https://www.irctc.co.in/nget/train-search`;
    window.open(bookingUrl, '_blank');
    console.log('Booking train:', train.name, train.number);
  };

  return (
    <Card className="p-6 hover-elevate" data-testid="card-train">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Train className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-lg">{train.name}</h3>
              <span className="text-sm text-muted-foreground">({train.number})</span>
            </div>
            
            <div className="flex items-center gap-3 text-sm">
              <div className="flex flex-col">
                <span className="text-xl font-bold">{train.departure}</span>
                <span className="text-muted-foreground">{train.from}</span>
              </div>
              
              <div className="flex flex-col items-center px-4">
                <Clock className="h-4 w-4 text-muted-foreground mb-1" />
                <span className="text-xs text-muted-foreground">{train.duration}</span>
              </div>
              
              <div className="flex flex-col">
                <span className="text-xl font-bold">{train.arrival}</span>
                <span className="text-muted-foreground">{train.to}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between gap-4">
          <div className="flex gap-2">
            <Badge variant="secondary">{train.class}</Badge>
            <Badge 
              variant={train.availability === 'Available' ? 'default' : 'secondary'}
              data-testid="badge-availability"
            >
              {train.availability}
            </Badge>
          </div>
          
          <Button 
            className="gap-2"
            onClick={handleBook}
            data-testid="button-book-train"
          >
            Book on IRCTC
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
