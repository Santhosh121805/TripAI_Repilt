import { Button } from "@/components/ui/button";
import { SiGoogle } from "react-icons/si";

interface GoogleSignInProps {
  onSignIn?: () => void;
}

export default function GoogleSignIn({ onSignIn }: GoogleSignInProps) {
  const handleSignIn = () => {
    // todo: remove mock functionality - Implement real Google OAuth
    console.log('Google Sign-In clicked');
    onSignIn?.();
  };

  return (
    <Button 
      variant="outline" 
      className="gap-2 w-full sm:w-auto"
      onClick={handleSignIn}
      data-testid="button-google-signin"
    >
      <SiGoogle className="h-4 w-4" />
      Sign in with Google
    </Button>
  );
}
