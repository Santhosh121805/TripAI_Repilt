import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { 
  Plane, 
  Hotel, 
  Train, 
  Bus, 
  Car, 
  Mic, 
  Vibrate, 
  Volume2, 
  Brain,
  Zap,
  Shield,
  Globe,
  ArrowRight
} from "lucide-react";
import { useState } from "react";
import heroImage from "@assets/generated_images/Hero_travel_scene_diverse_travelers_accb75f4.png";

interface LandingProps {
  onStartChat: () => void;
}

export default function Landing({ onStartChat }: LandingProps) {
  const [hapticEnabled, setHapticEnabled] = useState(true);
  const [vibrationIntensity, setVibrationIntensity] = useState([75]);
  const [voiceSpeed, setVoiceSpeed] = useState([100]);

  const testVibration = () => {
    if ('vibrate' in navigator && hapticEnabled) {
      navigator.vibrate(200);
      console.log('Vibration triggered');
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.6)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="relative z-10 text-center px-4 max-w-5xl">
          <Badge 
            variant="outline" 
            className="mb-6 border-white/30 bg-white/10 px-4 py-2 text-white backdrop-blur-sm"
          >
            <Vibrate className="mr-2 h-4 w-4" />
            Voice & Haptic Enabled for Everyone
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Stop Opening Multiple Tabs
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
            Get all your travel options – flights, hotels, trains, buses, and cabs – with a single voice prompt or text query. 
            No more switching between MakeMyTrip, RedBus, IRCTC, Uber, and Goibibo.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              className="text-lg px-8 h-14 gap-2"
              onClick={onStartChat}
              data-testid="button-start-planning"
            >
              Start Planning Your Trip
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-white/90">
            <div className="flex items-center gap-2">
              <Mic className="h-5 w-5" />
              <span>Voice Input</span>
            </div>
            <div className="flex items-center gap-2">
              <Vibrate className="h-5 w-5" />
              <span>Haptic Feedback</span>
            </div>
            <div className="flex items-center gap-2">
              <Volume2 className="h-5 w-5" />
              <span>Audio Responses</span>
            </div>
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              <span>AI-Powered</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">One Voice Prompt. All Your Travel Choices.</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simply ask "Take me to Goa next weekend" and TripAI instantly searches flights, hotels, trains, and buses – 
              all without opening a single tab. Just speak or type, and we'll do the rest.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 hover-elevate">
              <Plane className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Flights</h3>
              <p className="text-muted-foreground mb-4">
                Live prices from Amadeus API. Compare airlines and get the best deals instantly.
              </p>
              <Badge variant="secondary">Books on MakeMyTrip</Badge>
            </Card>

            <Card className="p-6 hover-elevate">
              <Hotel className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Hotels</h3>
              <p className="text-muted-foreground mb-4">
                Find perfect stays with ratings, amenities, and location details.
              </p>
              <Badge variant="secondary">Books on Goibibo</Badge>
            </Card>

            <Card className="p-6 hover-elevate">
              <Train className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Trains</h3>
              <p className="text-muted-foreground mb-4">
                Check availability and book confirmed tickets on Indian Railways.
              </p>
              <Badge variant="secondary">Books on IRCTC</Badge>
            </Card>

            <Card className="p-6 hover-elevate">
              <Bus className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Buses</h3>
              <p className="text-muted-foreground mb-4">
                Compare operators, timings, and seat availability across routes.
              </p>
              <Badge variant="secondary">Books on RedBus</Badge>
            </Card>

            <Card className="p-6 hover-elevate">
              <Car className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Cabs</h3>
              <p className="text-muted-foreground mb-4">
                Book rides with ETA and pricing from Uber and OLA.
              </p>
              <Badge variant="secondary">Books on Uber/OLA</Badge>
            </Card>

            <Card className="p-6 hover-elevate">
              <Brain className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Smart AI</h3>
              <p className="text-muted-foreground mb-4">
                Powered by Groq LLaMA 3 for intelligent query understanding.
              </p>
              <Badge variant="secondary">Natural Language</Badge>
            </Card>
          </div>
        </div>
      </section>

      {/* Accessibility Settings Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Accessibility First</h2>
            <p className="text-xl text-muted-foreground">
              Customize your experience with voice, haptic, and audio controls
            </p>
          </div>

          <Card className="p-8">
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="haptic-main" className="text-lg font-semibold flex items-center gap-2">
                    <Vibrate className="h-5 w-5" />
                    Haptic Feedback
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Vibrate when search results are found
                  </p>
                </div>
                <Switch
                  id="haptic-main"
                  checked={hapticEnabled}
                  onCheckedChange={setHapticEnabled}
                  data-testid="switch-haptic-main"
                />
              </div>

              {hapticEnabled && (
                <div className="space-y-4 pl-8 border-l-2 border-primary/20">
                  <div className="flex items-center justify-between">
                    <Label>Vibration Intensity</Label>
                    <span className="text-sm text-muted-foreground">{vibrationIntensity[0]}%</span>
                  </div>
                  <Slider
                    value={vibrationIntensity}
                    onValueChange={setVibrationIntensity}
                    max={100}
                    step={25}
                    className="w-full"
                    data-testid="slider-vibration-main"
                  />
                  <Button 
                    variant="outline" 
                    className="w-full gap-2"
                    onClick={testVibration}
                    data-testid="button-test-vibration-main"
                  >
                    <Vibrate className="h-4 w-4" />
                    Test Vibration
                  </Button>
                </div>
              )}

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-lg font-semibold flex items-center gap-2">
                    <Volume2 className="h-5 w-5" />
                    Voice Speed
                  </Label>
                  <span className="text-sm text-muted-foreground">{voiceSpeed[0]}%</span>
                </div>
                <Slider
                  value={voiceSpeed}
                  onValueChange={setVoiceSpeed}
                  min={50}
                  max={150}
                  step={25}
                  className="w-full"
                  data-testid="slider-voice-main"
                />
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Why TripAI Section */}
      <section className="py-20 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose TripAI?</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No More Tab Stress</h3>
              <p className="text-muted-foreground">
                One search finds all options. Stop juggling between MakeMyTrip, RedBus, IRCTC, Uber, and Goibibo tabs.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure & Trusted</h3>
              <p className="text-muted-foreground">
                Direct booking links to official platforms - your data stays safe
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Globe className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Universally Accessible</h3>
              <p className="text-muted-foreground">
                Voice, haptic, and audio features make travel planning easy for everyone
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Say Goodbye to Multiple Browser Tabs
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Just speak or type your travel plans. TripAI searches everything in seconds – 
            flights, hotels, trains, buses, and cabs. All your choices, one simple conversation.
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            className="text-lg px-8 h-14 gap-2"
            onClick={onStartChat}
            data-testid="button-start-cta"
          >
            Start Your Journey Now
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}
