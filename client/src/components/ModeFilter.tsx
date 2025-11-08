import { Button } from "@/components/ui/button";
import { Plane, Hotel, Train, Bus, Car } from "lucide-react";
import { cn } from "@/lib/utils";

export type TravelMode = "all" | "flights" | "hotels" | "trains" | "buses" | "cabs";

interface ModeFilterProps {
  selectedMode: TravelMode;
  onModeChange: (mode: TravelMode) => void;
}

const modes = [
  { id: "all" as TravelMode, label: "All", icon: null },
  { id: "flights" as TravelMode, label: "Flights", icon: Plane },
  { id: "hotels" as TravelMode, label: "Hotels", icon: Hotel },
  { id: "trains" as TravelMode, label: "Trains", icon: Train },
  { id: "buses" as TravelMode, label: "Buses", icon: Bus },
  { id: "cabs" as TravelMode, label: "Cabs", icon: Car },
];

export default function ModeFilter({ selectedMode, onModeChange }: ModeFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 p-4 border-b">
      {modes.map((mode) => {
        const Icon = mode.icon;
        const isSelected = selectedMode === mode.id;
        
        return (
          <Button
            key={mode.id}
            variant={isSelected ? "default" : "outline"}
            size="sm"
            className={cn(
              "gap-2",
              !isSelected && "hover-elevate active-elevate-2"
            )}
            onClick={() => onModeChange(mode.id)}
            data-testid={`button-filter-${mode.id}`}
          >
            {Icon && <Icon className="h-4 w-4" />}
            {mode.label}
          </Button>
        );
      })}
    </div>
  );
}
