'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { Loader2 } from 'lucide-react';

export default function AuthCallbackPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    // If the user object is available (login successful), redirect to dashboard.
    if (!isUserLoading && user) {
      router.push('/dashboard');
    }
    
    // If auth state loading is finished and there's still no user, something went wrong.
    // Redirect back to the login page.
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  // Display a loader while we wait for the auth state to resolve.
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background">
      <Loader2 className="h-16 w-16 animate-spin text-primary" />
      <p className="ml-4 text-muted-foreground">Finalizing login...</p>
    </div>
  );
}
