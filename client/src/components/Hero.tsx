import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mic, Vibrate, Volume2 } from "lucide-react";
import heroImage from "@assets/generated_images/Hero_travel_scene_diverse_travelers_accb75f4.png";

interface HeroProps {
  onGetStarted: () => void;
}

export default function Hero({ onGetStarted }: HeroProps) {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.6)), url(${heroImage})`
        }}
      />
      
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <Badge 
          variant="outline" 
          className="mb-6 border-white/30 bg-white/10 px-4 py-2 text-white backdrop-blur-sm"
          data-testid="badge-accessibility"
        >
          <Vibrate className="mr-2 h-4 w-4" />
          Voice & Touch Enabled
        </Badge>
        
        <h1 className="mb-4 max-w-4xl text-5xl font-bold text-white md:text-6xl lg:text-7xl">
          TripAI – Your Smart Travel Companion
        </h1>
        
        <p className="mb-8 max-w-2xl text-lg text-white/90 md:text-xl">
          Book flights, hotels, trains, buses, and cabs with just your voice. Travel planning made effortless for everyone.
        </p>
        
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button 
            size="lg" 
            className="min-w-[200px] text-lg"
            onClick={onGetStarted}
            data-testid="button-get-started"
          >
            Start Planning Your Trip
          </Button>
          
          <Button 
            size="lg" 
            variant="outline" 
            className="min-w-[200px] border-white/30 bg-white/10 text-lg text-white backdrop-blur-sm"
            data-testid="button-learn-more"
          >
            Learn More
          </Button>
        </div>
        
        <div className="mt-12 flex items-center gap-6 text-white/80">
          <div className="flex items-center gap-2">
            <Mic className="h-5 w-5" />
            <span className="text-sm">Voice Input</span>
          </div>
          <div className="flex items-center gap-2">
            <Vibrate className="h-5 w-5" />
            <span className="text-sm">Haptic Feedback</span>
          </div>
          <div className="flex items-center gap-2">
            <Volume2 className="h-5 w-5" />
            <span className="text-sm">Audio Responses</span>
          </div>
        </div>
      </div>
    </div>
  );
}
