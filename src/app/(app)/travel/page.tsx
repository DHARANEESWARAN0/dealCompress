'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Plane, Train, Bus, Loader2, MapPin, Navigation, Filter, Star, Ticket } from 'lucide-react';
import { Combobox } from '@/components/ui/combobox';
import type { TravelDeal } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { searchTravelAction } from './actions';
import { useToast } from '@/hooks/use-toast';
import { INDIAN_DESTINATIONS } from '@/lib/destinations';

type TravelMode = 'All' | 'Flight' | 'Train' | 'Bus';

const MODE_ICONS: Record<string, any> = {
  Flight: Plane,
  Train: Train,
  Bus: Bus,
};

export default function TravelPage() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [searchResults, setSearchResults] = useState<TravelDeal[] | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchMessage, setSearchMessage] = useState('');
  const [sortOption, setSortOption] = useState<'price' | 'rating'>('price');
  const [activeTab, setActiveTab] = useState<TravelMode>('All');
  const { toast } = useToast();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!from || !to || from === to) return;

    setIsSearching(true);
    setSearchResults(null);

    const fromLabel = INDIAN_DESTINATIONS.find(d => d.value === from)?.label || from;
    const toLabel = INDIAN_DESTINATIONS.find(d => d.value === to)?.label || to;

    const { results, error } = await searchTravelAction(fromLabel, toLabel);

    if (error) {
      toast({ title: "Search Error", description: error, variant: "destructive" });
    } else {
      setSearchResults(results);
      setSearchMessage(`${fromLabel} → ${toLabel}`);
      setActiveTab('All');
    }
    setIsSearching(false);
  };
  
  const sortedResults = useMemo(() => {
    if (!searchResults) return null;
    return [...searchResults].sort((a, b) => 
      sortOption === 'price' ? a.price - b.price : b.rating - a.rating
    );
  }, [searchResults, sortOption]);

  const getResultsByType = (mode: TravelMode) => {
    if (!sortedResults) return [];
    return mode === 'All' ? sortedResults : sortedResults.filter(deal => deal.mode === mode);
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-12 md:py-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <header className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 text-primary font-black text-xs mb-6 uppercase tracking-widest border border-primary/20 backdrop-blur-md">
             <Plane className="h-4 w-4" /> Bharat Express
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Pan-India Travel
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground font-medium">
            Search 2000+ hubs across Bharat for Flights, Trains, and Buses.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <Card className="liquid-glass shadow-2xl rounded-[2.5rem] overflow-hidden border border-white/10 ring-1 ring-white/5">
              <CardContent className="p-8">
                <form onSubmit={handleSearch} className="space-y-8">
                    <div className="space-y-8">
                        <div className="flex items-start gap-5">
                            <div className="flex flex-col items-center gap-2 pt-1">
                                <div className="p-3 bg-primary text-white rounded-xl shadow-xl">
                                    <MapPin className="h-5 w-5" />
                                </div>
                                <div className="w-0.5 h-14 bg-gradient-to-b from-primary to-accent rounded-full opacity-20" />
                            </div>
                            <div className="flex-1 space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Origin City</label>
                                <Combobox 
                                  options={INDIAN_DESTINATIONS} 
                                  value={from} 
                                  onChange={setFrom} 
                                  placeholder="Select origin..." 
                                  searchPlaceholder="Search 2000+ hubs..."
                                  noResultsText="City or town not found. Try searching a major hub."
                                />
                            </div>
                        </div>

                        <div className="flex items-start gap-5">
                            <div className="p-3 bg-accent text-white rounded-xl shadow-xl">
                                <Navigation className="h-5 w-5" />
                            </div>
                            <div className="flex-1 space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Destination City</label>
                                <Combobox 
                                  options={INDIAN_DESTINATIONS} 
                                  value={to} 
                                  onChange={setTo} 
                                  placeholder="Where to?" 
                                  searchPlaceholder="Search 2000+ hubs..."
                                  noResultsText="City or town not found. Try searching a major hub."
                                />
                            </div>
                        </div>
                    </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full h-16 rounded-2xl font-black text-lg shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98]" 
                    disabled={isSearching || !from || !to || from === to}
                  >
                    {isSearching ? <Loader2 className="h-6 w-6 animate-spin" /> : 'Search All Routes'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-8 space-y-10">
            <AnimatePresence mode="wait">
              {isSearching ? (
                <div className="flex flex-col items-center justify-center py-32 gap-8 liquid-glass rounded-[3rem]">
                    <Loader2 className="h-12 w-12 animate-spin text-primary/40" />
                    <p className="text-sm font-black text-muted-foreground animate-pulse tracking-widest uppercase">Contacting Carriers...</p>
                </div>
              ) : sortedResults && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-6 px-4">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-primary/20 rounded-lg">
                           <Ticket className="h-6 w-6 text-primary" />
                        </div>
                        <h2 className="text-lg font-black tracking-tight uppercase leading-none text-foreground">{searchMessage}</h2>
                      </div>
                      <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                              <Button variant="outline" className="rounded-2xl font-black h-12 border-white/10 bg-white/5 px-6 text-xs uppercase tracking-widest">
                                 <Filter className="mr-2 h-4 w-4 text-primary" /> Sort: {sortOption}
                              </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent className="rounded-2xl p-2 bg-card/90 backdrop-blur-3xl border-white/10 shadow-2xl">
                              <DropdownMenuItem onSelect={() => setSortOption('price')} className="rounded-xl font-bold p-3">Price (Low to High)</DropdownMenuItem>
                              <DropdownMenuItem onSelect={() => setSortOption('rating')} className="rounded-xl font-bold p-3">Customer Rating</DropdownMenuItem>
                          </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as TravelMode)} className="w-full">
                      <TabsList className="grid w-full grid-cols-4 h-14 rounded-2xl bg-white/5 p-2 border border-white/10 backdrop-blur-md">
                        {['All', 'Flight', 'Train', 'Bus'].map(mode => (
                          <TabsTrigger key={mode} value={mode} className="rounded-xl font-black text-[10px] uppercase tracking-widest data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-xl transition-all">
                            {mode}
                          </TabsTrigger>
                        ))}
                      </TabsList>
                      <div className="mt-8 space-y-4">
                         {getResultsByType(activeTab).map((deal, idx) => {
                            const Icon = MODE_ICONS[deal.mode] || Ticket;
                            return (
                              <motion.div key={idx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.04 }}>
                                <Card className="overflow-hidden border border-white/5 shadow-xl liquid-glass group hover:bg-card/60 transition-all rounded-[1.5rem] ring-1 ring-white/5">
                                  <CardContent className="p-6 flex flex-col md:flex-row items-center gap-8">
                                    <div className="p-4 bg-primary/10 rounded-2xl border border-white/10 group-hover:bg-primary group-hover:text-white transition-all shadow-lg">
                                      <Icon className="h-5 w-5" />
                                    </div>
                                    <div className="flex-1 text-center md:text-left space-y-1">
                                      <p className="text-base font-black tracking-tight uppercase text-foreground">{deal.brand}</p>
                                      <div className="flex items-center justify-center md:justify-start gap-3 text-[9px] font-black text-muted-foreground uppercase tracking-widest">
                                        <span className="text-foreground/80">{deal.from}</span>
                                        <div className="h-0.5 w-6 bg-primary/30 rounded-full" />
                                        <span className="text-foreground/80">{deal.to}</span>
                                      </div>
                                    </div>
                                    <div className="text-center md:text-right space-y-1">
                                      <p className="text-xl font-black text-primary tracking-tighter">₹{deal.price.toLocaleString()}</p>
                                      <div className="flex items-center justify-center md:justify-end gap-1.5">
                                        <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                                        <span className="text-xs font-black">{deal.rating}</span>
                                      </div>
                                    </div>
                                    <Button className="w-full md:w-auto rounded-xl font-black px-8 h-12 shadow-xl hover:scale-105 transition-all text-xs uppercase tracking-widest">Book Now</Button>
                                  </CardContent>
                                </Card>
                              </motion.div>
                            )
                         })}
                      </div>
                    </Tabs>
                  </motion.div>
              )}
             </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
