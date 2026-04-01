'use client';

import { AuthProvider } from '@/context/auth-provider';
import { PageTransition } from '@/components/layout/page-transition';
import { Logo } from '@/components/shared/logo';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <div className="relative flex min-h-screen w-full items-center justify-center bg-background p-6 overflow-hidden">
        {/* Animated Background Blobs for "Liquid" feel */}
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-primary/15 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-accent/15 rounded-full blur-[140px] animate-pulse delay-1000" />
        
        {/* Back Button positioned absolute relative to viewport */}
        <div className="fixed top-8 left-8 z-50">
          <Button 
            variant="ghost" 
            asChild 
            size="lg" 
            className="text-muted-foreground hover:text-primary transition-all font-black uppercase tracking-widest text-[10px] bg-background/50 backdrop-blur-md rounded-2xl border border-white/10 shadow-xl hover:scale-105 active:scale-95"
          >
            <Link href="/">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Back to Home
            </Link>
          </Button>
        </div>
        
        <div className="relative w-full max-w-lg z-10 flex flex-col items-center justify-center">
          <PageTransition>
            <Card className="liquid-glass w-full p-10 md:p-14 shadow-[0_48px_80px_-16px_rgba(0,0,0,0.4)] rounded-[3.5rem] border border-white/10 ring-1 ring-white/5 mx-auto">
              <div className="mb-10 flex justify-center">
                <div className="scale-125">
                  <Logo />
                </div>
              </div>
              <div className="w-full">
                {children}
              </div>
            </Card>
          </PageTransition>
        </div>
      </div>
    </AuthProvider>
  );
}
