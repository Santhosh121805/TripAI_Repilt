import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Settings2, Moon, Sun } from "lucide-react";
import MessageBubble from "@/components/MessageBubble";
import TypingIndicator from "@/components/TypingIndicator";
import ChatInput from "@/components/ChatInput";
import ModeFilter, { TravelMode } from "@/components/ModeFilter";
import FlightCard, { FlightData } from "@/components/FlightCard";
import HotelCard, { HotelData } from "@/components/HotelCard";
import TrainCard, { TrainData } from "@/components/TrainCard";
import BusCard, { BusData } from "@/components/BusCard";
import CabCard, { CabData } from "@/components/CabCard";
import GoogleSignIn from "@/components/GoogleSignIn";
import AccessibilityPanel from "@/components/AccessibilityPanel";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import goaBeach from "@assets/generated_images/Goa_beach_sunset_destination_f1203fcf.png";
import hotelRoom from "@assets/generated_images/Luxury_hotel_room_interior_f4d69fff.png";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: string;
  results?: TravelResult[];
}

interface TravelResult {
  type: 'flight' | 'hotel' | 'train' | 'bus' | 'cab';
  data: FlightData | HotelData | TrainData | BusData | CabData;
}

interface ChatInterfaceProps {
  onBack?: () => void;
}

export default function ChatInterface({ onBack }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedMode, setSelectedMode] = useState<TravelMode>("all");
  const [darkMode, setDarkMode] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    // Trigger vibration when results are found (accessibility feature)
    if (messages.length > 0 && messages[messages.length - 1].results) {
      if ('vibrate' in navigator) {
        navigator.vibrate([200, 100, 200]);
      }
    }
  }, [messages]);

  // todo: remove mock functionality - Mock travel data
  const mockResults = {
    flight: {
      type: 'flight' as const,
      data: {
        airline: "IndiGo",
        from: "Mumbai (BOM)",
        to: "Delhi (DEL)",
        departure: "06:00 AM",
        arrival: "08:15 AM",
        duration: "2h 15m",
        price: "₹3,450",
        stops: 0,
        bookingUrl: "https://www.makemytrip.com"
      }
    },
    hotel: {
      type: 'hotel' as const,
      data: {
        name: "Grand Coastal Resort",
        location: "Candolim Beach, Goa",
        rating: 4.5,
        price: "₹2,850",
        amenities: ['wifi', 'breakfast', 'pool', 'spa'],
        image: hotelRoom,
        bookingUrl: "https://www.goibibo.com"
      }
    },
    train: {
      type: 'train' as const,
      data: {
        name: "Rajdhani Express",
        number: "12951",
        from: "Mumbai Central",
        to: "New Delhi",
        departure: "16:55",
        arrival: "08:35",
        duration: "15h 40m",
        class: "3AC",
        availability: "Available",
        bookingUrl: "https://www.irctc.co.in"
      }
    },
    bus: {
      type: 'bus' as const,
      data: {
        operator: "VRL Travels",
        from: "Bangalore",
        to: "Goa",
        departure: "22:30",
        arrival: "08:45",
        duration: "10h 15m",
        type: "Sleeper AC",
        price: "₹1,200",
        seatsAvailable: 12,
        bookingUrl: "https://www.redbus.in"
      }
    },
    cab: {
      type: 'cab' as const,
      data: {
        provider: "Uber",
        vehicleType: "UberGo",
        from: "Airport",
        to: "MG Road",
        eta: "5 min",
        price: "₹250",
        capacity: 4,
        bookingUrl: "https://www.uber.com"
      }
    }
  };

  const handleSendMessage = (text: string) => {
    const now = new Date();
    const timestamp = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      isUser: true,
      timestamp
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // todo: remove mock functionality - Simulate AI processing and determine result type
    setTimeout(() => {
      const lowerText = text.toLowerCase();
      let results: TravelResult[] = [];
      let responseText = "";

      // Smart mode detection based on query
      if (lowerText.includes('flight')) {
        results = [mockResults.flight];
        responseText = "I found a great flight option for you!";
        setSelectedMode('flights');
      } else if (lowerText.includes('hotel')) {
        results = [mockResults.hotel];
        responseText = "Here's a perfect hotel for your stay!";
        setSelectedMode('hotels');
      } else if (lowerText.includes('train')) {
        results = [mockResults.train];
        responseText = "I found this train for your journey!";
        setSelectedMode('trains');
      } else if (lowerText.includes('bus')) {
        results = [mockResults.bus];
        responseText = "Here's a comfortable bus option!";
        setSelectedMode('buses');
      } else if (lowerText.includes('cab') || lowerText.includes('taxi')) {
        results = [mockResults.cab];
        responseText = "I can help you book a cab!";
        setSelectedMode('cabs');
      } else {
        // Show multiple options
        results = [mockResults.flight, mockResults.hotel];
        responseText = "I found several travel options for you! Here are the best matches:";
        setSelectedMode('all');
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        isUser: false,
        timestamp,
        results
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const filteredMessages = messages.map(msg => {
    if (!msg.results) return msg;
    
    if (selectedMode === 'all') return msg;
    
    const filteredResults = msg.results.filter(result => {
      if (selectedMode === 'flights') return result.type === 'flight';
      if (selectedMode === 'hotels') return result.type === 'hotel';
      if (selectedMode === 'trains') return result.type === 'train';
      if (selectedMode === 'buses') return result.type === 'bus';
      if (selectedMode === 'cabs') return result.type === 'cab';
      return true;
    });
    
    return { ...msg, results: filteredResults };
  });

  const renderResult = (result: TravelResult) => {
    switch (result.type) {
      case 'flight':
        return <FlightCard key={`flight-${Math.random()}`} flight={result.data as FlightData} />;
      case 'hotel':
        return <HotelCard key={`hotel-${Math.random()}`} hotel={result.data as HotelData} />;
      case 'train':
        return <TrainCard key={`train-${Math.random()}`} train={result.data as TrainData} />;
      case 'bus':
        return <BusCard key={`bus-${Math.random()}`} bus={result.data as BusData} />;
      case 'cab':
        return <CabCard key={`cab-${Math.random()}`} cab={result.data as CabData} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen flex-col">
      {/* Header */}
      <header className="flex items-center justify-between border-b p-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onBack ? onBack() : window.location.reload()}
            data-testid="button-back"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold">TripAI</h1>
            <p className="text-xs text-muted-foreground">Your Smart Travel Companion</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <GoogleSignIn />
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setDarkMode(!darkMode)}
            data-testid="button-theme-toggle"
          >
            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" data-testid="button-accessibility-settings">
                <Settings2 className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Settings</SheetTitle>
                <SheetDescription>
                  Configure your accessibility preferences
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6">
                <AccessibilityPanel />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Mode Filter */}
      <ModeFilter selectedMode={selectedMode} onModeChange={setSelectedMode} />

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="mx-auto max-w-4xl space-y-4">
          {filteredMessages.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <h2 className="mb-2 text-2xl font-bold">Welcome to TripAI!</h2>
              <p className="mb-6 text-muted-foreground">
                Ask me about flights, hotels, trains, buses, or cabs.
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                <Button
                  variant="outline"
                  className="justify-start"
                  onClick={() => handleSendMessage("Find me a flight from Mumbai to Delhi tomorrow")}
                  data-testid="button-example-flight"
                >
                  Find me a flight from Mumbai to Delhi
                </Button>
                <Button
                  variant="outline"
                  className="justify-start"
                  onClick={() => handleSendMessage("Show me hotels in Goa under ₹3000")}
                  data-testid="button-example-hotel"
                >
                  Hotels in Goa under ₹3000
                </Button>
                <Button
                  variant="outline"
                  className="justify-start"
                  onClick={() => handleSendMessage("Book me a cab to the airport")}
                  data-testid="button-example-cab"
                >
                  Book a cab to the airport
                </Button>
                <Button
                  variant="outline"
                  className="justify-start"
                  onClick={() => handleSendMessage("Get me a bus from Bangalore to Goa")}
                  data-testid="button-example-bus"
                >
                  Bus from Bangalore to Goa
                </Button>
              </div>
            </div>
          )}
          
          {filteredMessages.map((message) => (
            <div key={message.id} className="space-y-4">
              <MessageBubble
                message={message.text}
                isUser={message.isUser}
                timestamp={message.timestamp}
              />
              {message.results && message.results.length > 0 && (
                <div className="ml-11 space-y-4">
                  {message.results.map((result, idx) => (
                    <div key={idx}>{renderResult(result)}</div>
                  ))}
                </div>
              )}
            </div>
          ))}
          
          {isTyping && <TypingIndicator />}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <ChatInput onSendMessage={handleSendMessage} />
    </div>
  );
}
