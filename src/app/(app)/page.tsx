import { Search, TrendingUp, ShieldCheck, Zap } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TrendingDealsCarousel } from '@/components/deals/trending-deals-carousel';
import { Card, CardContent } from '@/components/ui/card';

export default function HomePage() {
  return (
    <div className="flex flex-col pb-20">
      <section className="relative w-full py-24 md:py-32 lg:py-48 overflow-hidden">
        <div className="container relative mx-auto max-w-7xl px-4 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-primary font-black text-xs mb-8 uppercase tracking-[0.3em] animate-in fade-in slide-in-from-top-4 duration-1000">
             <Zap className="h-4 w-4 fill-primary" /> AI-Powered Intelligence
          </div>
          <h1 className="text-6xl font-black tracking-tighter sm:text-7xl md:text-8xl lg:text-9xl mb-8 leading-[0.9] animate-in fade-in slide-in-from-bottom-8 duration-1000">
            Find Your Best <span className="text-primary italic relative">Deal. <span className="absolute -bottom-2 left-0 w-full h-2 bg-primary/20 rounded-full blur-xl" /></span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-xl md:text-2xl text-muted-foreground font-medium leading-relaxed opacity-80 animate-in fade-in duration-1000 delay-300">
            Liquid glass search for any product, service, or ticket across Bharat&apos;s biggest platforms.
          </p>
          
          <Card className="mx-auto mt-14 max-w-4xl overflow-hidden border border-white/10 bg-card/20 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] backdrop-blur-3xl rounded-[2.5rem] ring-1 ring-white/10 animate-in fade-in zoom-in-95 duration-1000 delay-500">
            <CardContent className="p-6 md:p-8">
              <form action="/compare">
                <div className="flex w-full flex-col sm:flex-row items-center gap-4">
                  <div className="relative flex-1 w-full">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground opacity-50" />
                    <Input
                      name="q"
                      type="search"
                      placeholder="iPhone, Mumbai to Delhi, Ola prices..."
                      className="w-full h-16 md:h-20 rounded-2xl bg-white/5 pl-16 text-xl focus:bg-white/10 shadow-inner border-none transition-all placeholder:opacity-50"
                    />
                  </div>
                  <Button type="submit" size="lg" className="h-16 md:h-20 px-12 rounded-2xl text-xl font-black shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all w-full sm:w-auto">
                    Search Now
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="w-full py-24">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="flex items-center gap-3 mb-4">
                 <div className="p-2 bg-primary/10 rounded-xl">
                    <TrendingUp className="h-6 w-6 text-primary" />
                 </div>
                 <span className="text-xs font-black uppercase tracking-[0.2em] text-primary">Live Market Pulse</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight">
                Trending <span className="text-primary">Deals</span>
              </h2>
            </div>
            <Button asChild variant="outline" className="rounded-2xl font-black h-12 border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10">
              <Link href="/compare">Explore Entire Catalog</Link>
            </Button>
          </div>
          <TrendingDealsCarousel />
        </div>
      </section>

      <section className="w-full py-24 border-y border-white/5 bg-white/5 backdrop-blur-sm">
        <div className="container mx-auto px-4 max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-12">
           <div className="flex flex-col items-center text-center space-y-4">
              <div className="p-5 bg-card/40 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-xl">
                 <Search className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-black tracking-tight">Multi-Platform</h3>
              <p className="text-muted-foreground font-medium">Search Amazon, Flipkart, Uber, Ola and IRCTC in one tap.</p>
           </div>
           <div className="flex flex-col items-center text-center space-y-4">
              <div className="p-5 bg-card/40 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-xl">
                 <ShieldCheck className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-2xl font-black tracking-tight">Verified Live</h3>
              <p className="text-muted-foreground font-medium">Real-time database sync ensures you never miss a price drop.</p>
           </div>
           <div className="flex flex-col items-center text-center space-y-4">
              <div className="p-5 bg-card/40 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-xl">
                 <Zap className="h-8 w-8 text-yellow-500" />
              </div>
              <h3 className="text-2xl font-black tracking-tight">AI Advisory</h3>
              <p className="text-muted-foreground font-medium">Smart buying recommendations powered by Gemini 1.5 Pro.</p>
           </div>
        </div>
      </section>
    </div>
  );
}