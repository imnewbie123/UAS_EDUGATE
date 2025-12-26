'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { Loader2 } from 'lucide-react';

export default function AuthCallbackPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    // This effect runs whenever the auth state changes.
    
    // If auth is still loading, we wait.
    if (isUserLoading) {
      return;
    }

    // Once loading is complete, check the user status.
    if (user) {
      // If a user object exists, login was successful. Redirect to the dashboard.
      router.push('/dashboard');
    } else {
      // If there's no user, the login failed or was cancelled. Redirect back to the login page.
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  // Display a loader on this page. The user will only see this for a brief moment
  // while the auth state is being confirmed.
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background">
      <Loader2 className="h-16 w-16 animate-spin text-primary" />
      <p className="ml-4 text-muted-foreground">Finalizing login...</p>
    </div>
  );
}
