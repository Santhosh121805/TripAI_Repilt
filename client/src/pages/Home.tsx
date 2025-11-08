import { useState } from "react";
import Auth from "./Auth";
import Landing from "./Landing";
import ChatInterface from "./ChatInterface";

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showChat, setShowChat] = useState(false);

  if (!isAuthenticated) {
    return <Auth onAuthenticated={() => setIsAuthenticated(true)} />;
  }

  if (showChat) {
    return <ChatInterface onBack={() => setShowChat(false)} />;
  }

  return <Landing onStartChat={() => setShowChat(true)} />;
}
