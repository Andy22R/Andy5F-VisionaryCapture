"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '@/app/components/auth-provider';
import { Camera, LoaderCircle } from 'lucide-react';

export function SplashScreen() {
  const { user, loading } = useAuthContext();
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!loading) {
        router.push(user ? '/home' : '/login');
      }
    }, 2000); 

    return () => clearTimeout(timer);
  }, [user, loading, router]);

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-background text-primary">
      <div className="flex flex-col items-center gap-4">
        <Camera className="h-16 w-16 text-accent" />
        <h1 className="font-headline text-4xl font-bold text-primary">
          Visionary Capture
        </h1>
        <p className="text-lg text-foreground/80">
          Capture Moments with Technology & Creativity
        </p>
         <div className="absolute bottom-16 flex items-center gap-2 text-muted-foreground">
          <LoaderCircle className="h-5 w-5 animate-spin" />
          <span>Loading your vision...</span>
        </div>
      </div>
    </div>
  );
}
