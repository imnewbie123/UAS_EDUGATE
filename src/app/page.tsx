import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LoginPage() {
  const loginImage = PlaceHolderImages.find(p => p.id === "login-hero");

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
            <CardDescription>Your gateway to academic success.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <p className="text-center text-sm text-muted-foreground">
              Sign in to access your dashboard.
            </p>
            <Button asChild className="w-full">
              <Link href="/dashboard">
                <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
                  <path fill="currentColor" d="M488 261.8C488 403.3 381.5 512 244 512 111.3 512 0 398.5 0 256S111.3 0 244 0c69.9 0 130.5 28.2 174.9 73.1l-63.5 61.8C330.4 112.3 291.5 96 244 96c-85.3 0-153.9 68.7-153.9 160s68.7 160 153.9 160c97.1 0 134.3-69.1 140.2-101.9H244v-79.6h239.3c5.3 29.3 7.7 61.2 7.7 95.4z"></path>
                </svg>
                Sign in with Google
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
