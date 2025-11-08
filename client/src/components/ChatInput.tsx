import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";
import VoiceButton from "./VoiceButton";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  placeholder?: string;
}

export default function ChatInput({ onSendMessage, placeholder = "Ask me about flights, hotels, trains..." }: ChatInputProps) {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim()) {
      onSendMessage(message);
      setMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleVoiceInput = (transcript: string) => {
    onSendMessage(transcript);
  };

  return (
    <div className="border-t p-4 bg-background">
      <div className="flex gap-2 max-w-4xl mx-auto">
        <VoiceButton onVoiceInput={handleVoiceInput} />
        
        <Input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          className="flex-1"
          data-testid="input-chat"
        />
        
        <Button
          onClick={handleSend}
          disabled={!message.trim()}
          size="icon"
          data-testid="button-send"
        >
          <Send className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
