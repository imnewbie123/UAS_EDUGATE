'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useRouter } from 'next/navigation';
import { useUser, useAuth } from '@/firebase';
import { signInWithGoogle } from '@/firebase/auth/service';
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const loginImage = PlaceHolderImages.find(p => p.id === "login-hero");
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [isSigningIn, setIsSigningIn] = useState(false);

  // This effect is the single source of truth for redirection.
  // It will run whenever the authentication state changes.
  useEffect(() => {
    // If the initial auth check is done and a user object exists, redirect to the dashboard.
    if (!isUserLoading && user) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router]);

  const handleSignIn = async () => {
    setIsSigningIn(true);
    if (!auth) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: "Firebase Authentication service is not available.",
      });
      setIsSigningIn(false);
      return;
    }
    try {
      // Just initiate the sign-in. The `useEffect` above will handle the redirect
      // when the `user` state is updated by the onAuthStateChanged listener.
      await signInWithGoogle(auth);
    } catch (error: any) {
      // This will mostly catch user cancellations, which we can safely ignore.
      if (error.code !== 'auth/popup-closed-by-user' && error.code !== 'auth/user-cancelled') {
        console.error("Google Sign-In Error:", error);
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: error.message || "Could not sign in with Google. Please try again.",
        });
      }
    } finally {
      // We set signing in to false, but the loader below will continue
      // to show based on `isUserLoading` which is more accurate.
      setIsSigningIn(false);
    }
  };

  // Show a full-screen loader if:
  // 1. We are initially checking for a user (`isUserLoading`).
  // 2. The user has initiated a sign-in (`isSigningIn`).
  // 3. A user object exists and we are waiting for the redirect effect to run.
  if (isUserLoading || isSigningIn || user) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  // Render the login page only when we are sure there is no user.
  return (
    <div className="relative min-h-screen w-full">
      {loginImage && <Image
        src={loginImage.imageUrl}
        alt={loginImage.description}
        fill
        className="object-cover"
        data-ai-hint={loginImage.imageHint}
      />}
      <div className="absolute inset-0 bg-primary/80" />
      <div className="relative z-10 flex min-h-screen items-center justify-center p-4">
        <Card className="w-full max-w-md bg-card/90 backdrop-blur-sm">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary">
              <GraduationCap className="h-8 w-8 text-primary-foreground" />
            </div>
            <CardTitle className="font-headline text-3xl">EduGate</CardTitle>
            <CardDescription>Gerbang Anda menuju kesuksesan akademis.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <p className="text-center text-sm text-muted-foreground">
              Masuk untuk mengakses dasbor Anda.
            </p>
            <Button onClick={handleSignIn} disabled={isSigningIn} className="w-full">
              {isSigningIn ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Masuk...
                </>
              ) : (
                <>
                  <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
                    <path fill="currentColor" d="M488 261.8C488 403.3 381.5 512 244 512 111.3 512 0 398.5 0 256S111.3 0 244 0c69.9 0 130.5 28.2 174.9 73.1l-63.5 61.8C330.4 112.3 291.5 96 244 96c-85.3 0-153.9 68.7-153.9 160s68.7 160 153.9 160c97.1 0 134.3-69.1 140.2-101.9H244v-79.6h239.3c5.3 29.3 7.7 61.2 7.7 95.4z"></path>
                  </svg>
                  Masuk dengan Google
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
