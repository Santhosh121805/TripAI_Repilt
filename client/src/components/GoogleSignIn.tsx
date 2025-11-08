import { SiGoogle } from "react-icons/si";
import { GoogleLogin, CredentialResponse } from "@react-oauth/google";
import { Button } from "@/components/ui/button";

interface GoogleSignInProps {
  onSignIn?: (user: { id: string; username: string }) => void;
}

export default function GoogleSignIn({ onSignIn }: GoogleSignInProps) {
  const handleSuccess = async (credentialResponse: CredentialResponse) => {
    try {
      const id_token = credentialResponse?.credential;
      if (!id_token) return;

      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id_token }),
      });

      if (!res.ok) {
        console.error("Auth failed", await res.text());
        return;
      }

      const payload = await res.json();
      onSignIn?.(payload.user);
    } catch (err) {
      console.error("Google sign-in error", err);
    }
  };

  const handleError = () => {
    console.error("Google login failed");
  };

  return (
    <div className="w-full">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={handleError}
        size="large"
        width="100%"
        text="continue_with"
        shape="rectangular"
        theme="outline"
      />
    </div>
  );
}
