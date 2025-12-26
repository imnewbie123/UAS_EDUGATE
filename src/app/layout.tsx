
'use client';

import type { ReactNode } from 'react';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { useUser } from '@/firebase/provider';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';

function AuthGuard({ children }: { children: ReactNode }) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isUserLoading) {
      // Tunggu hingga pengecekan selesai
      return;
    }

    const isAuthPage = pathname === '/login';

    if (!user && !isAuthPage) {
      // Jika tidak ada user dan tidak di halaman login, paksa ke login
      router.push('/login');
    } else if (user && isAuthPage) {
      // Jika ada user dan sedang di halaman login, paksa ke dashboard
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router, pathname]);

  // Tampilkan loader jika sedang memeriksa user ATAU jika akan melakukan pengalihan
  const isAuthPage = pathname === '/login';
  if (isUserLoading || (!user && !isAuthPage) || (user && isAuthPage)) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  // Jika semua kondisi sudah pas, tampilkan konten
  return <>{children}</>;
}


export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased" suppressHydrationWarning>
        <FirebaseClientProvider>
          <AuthGuard>{children}</AuthGuard>
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
