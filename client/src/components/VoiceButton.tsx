import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mic, MicOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface VoiceButtonProps {
  onVoiceInput?: (transcript: string) => void;
  className?: string;
}

export default function VoiceButton({ onVoiceInput, className }: VoiceButtonProps) {
  const [isListening, setIsListening] = useState(false);

  const toggleListening = () => {
    setIsListening(!isListening);
    console.log(isListening ? 'Stopped listening' : 'Started listening');
    
    // todo: remove mock functionality - Web Speech API integration
    if (!isListening && onVoiceInput) {
      setTimeout(() => {
        onVoiceInput("Find me a flight from Mumbai to Delhi tomorrow");
        setIsListening(false);
      }, 2000);
    }
  };

  return (
    <Button
      size="icon"
      variant={isListening ? "default" : "outline"}
      className={cn(
        "relative h-10 w-10 rounded-full",
        isListening && "animate-pulse",
        className
      )}
      onClick={toggleListening}
      data-testid="button-voice-input"
    >
      {isListening ? (
        <>
          <MicOff className="h-5 w-5" />
          <span className="absolute -inset-1 rounded-full border-2 border-primary animate-ping" />
        </>
      ) : (
        <Mic className="h-5 w-5" />
      )}
    </Button>
  );
}
