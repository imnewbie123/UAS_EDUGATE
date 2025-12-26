'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useUser } from '@/firebase';
import { Loader2 } from 'lucide-react';

export default function AuthWrapper({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // If the user check is complete...
    if (!isUserLoading) {
      // And there's no user...
      if (!user) {
        // And they are not already on the login page, redirect them there.
        if (pathname !== '/login') {
          router.push('/login');
        }
      } else {
        // If there IS a user and they are on the login page, redirect to dashboard.
        if (pathname === '/login') {
          router.push('/dashboard');
        }
      }
    }
  }, [user, isUserLoading, router, pathname]);

  // While checking for user or if user is not determined yet, show a loader.
  // But don't show a loader on the login page itself, let it render.
  if (isUserLoading && pathname !== '/login') {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }
  
  // If user is not loaded and not on login page, we show loader above.
  // If user is loaded and they are on a protected route, show children.
  // If user is not loaded but they are on login page, show children (the login page).
  if ((user && pathname !== '/login') || pathname === '/login') {
    return <>{children}</>;
  }

  // Fallback loader for any other transient states.
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background">
      <Loader2 className="h-16 w-16 animate-spin text-primary" />
    </div>
  );
}
