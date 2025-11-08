import MessageBubble from '../MessageBubble';

export default function MessageBubbleExample() {
  return (
    <div className="flex flex-col gap-4 p-6 max-w-2xl">
      <MessageBubble 
        message="Find me a flight from Mumbai to Delhi tomorrow morning" 
        isUser={true}
        timestamp="10:30 AM"
      />
      <MessageBubble 
        message="I found several flights for you! Here are the best options based on price and timing." 
        isUser={false}
        timestamp="10:30 AM"
      />
    </div>
  );
}
