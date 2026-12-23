"use client";
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/auth';


export default function ContinueWithGoogleButton() {
  const auth = useAuth();
  const handleContinueWithGoogle =  () => {
    auth?.loginWithGoogle();
  };

  return (
    <Button variant="outline" className="w-full"
      onClick={handleContinueWithGoogle}
    >
      Continue with Google
    </Button>
  );
}   