import { useState } from "react";
import Hero from "@/components/Hero";
import ChatInterface from "./ChatInterface";

export default function Home() {
  const [showChat, setShowChat] = useState(false);

  if (showChat) {
    return <ChatInterface />;
  }

  return (
    <div className="min-h-screen">
      <Hero onGetStarted={() => setShowChat(true)} />
    </div>
  );
}
