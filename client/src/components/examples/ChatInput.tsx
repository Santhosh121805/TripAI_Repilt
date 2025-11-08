import ChatInput from '../ChatInput';

export default function ChatInputExample() {
  return (
    <div className="w-full">
      <ChatInput onSendMessage={(msg) => console.log('Message sent:', msg)} />
    </div>
  );
}
