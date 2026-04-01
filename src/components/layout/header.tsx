'use client';

import {
  Car,
  LayoutGrid,
  Menu,
  Plane,
  Search,
  Wand2,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as React from 'react';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { UserNav } from '../auth/user-nav';
import { Logo } from '../shared/logo';
import { ModeToggle } from './mode-toggle';

const mainNav = [
  { href: '/', label: 'Home', icon: LayoutGrid },
  { href: '/compare', label: 'Products', icon: Search },
  { href: '/travel', label: 'Travel', icon: Plane },
  { href: '/rides', label: 'Rides', icon: Car },
  { href: '/ai-advisor', label: 'AI Advisor', icon: Wand2 },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-4 z-50 w-full px-4 md:px-8">
      <div className="container mx-auto max-w-7xl flex h-16 items-center px-6 rounded-2xl border border-white/10 bg-card/40 backdrop-blur-2xl shadow-xl">
        <div className="mr-8 hidden md:flex">
          <Logo />
        </div>
        <div className="flex items-center md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-10 w-10">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 border-r border-white/10 bg-card/80 backdrop-blur-2xl">
              <SheetHeader className="sr-only">
                <SheetTitle>Navigation Menu</SheetTitle>
                <SheetDescription>Access different sections of the application.</SheetDescription>
              </SheetHeader>
              <div className="mt-6 px-4">
                <Logo />
              </div>
              <nav className="mt-12 flex flex-col gap-2 px-4">
                {mainNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-4 rounded-xl px-4 py-3 text-lg font-bold transition-all',
                      pathname === item.href
                        ? 'bg-primary text-primary-foreground shadow-lg'
                        : 'text-muted-foreground hover:bg-white/10 hover:text-foreground'
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        <nav className="ml-8 hidden items-center space-x-8 text-sm font-bold md:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'transition-all hover:text-primary relative py-2',
                pathname === item.href
                  ? 'text-foreground'
                  : 'text-foreground/60'
              )}
            >
              {item.label}
              {pathname === item.href && (
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary rounded-full shadow-[0_0_10px_rgba(var(--primary),0.5)]" />
              )}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end gap-3">
          <ModeToggle />
          <UserNav />
        </div>
      </div>
    </header>
  );
}
