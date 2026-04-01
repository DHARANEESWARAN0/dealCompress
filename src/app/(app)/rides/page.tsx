'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, Loader2, Bike, CarTaxiFront, MapPin, Navigation, Map } from 'lucide-react';
import { Combobox } from '@/components/ui/combobox';
import { RideMap } from '@/components/rides/ride-map';
import { getRideEstimatesAction } from './actions';
import { useToast } from '@/hooks/use-toast';
import { type RideEstimate } from '@/services/rides-api';

const RIDE_ICONS: Record<string, any> = {
    Car: Car,
    Bike: Bike,
    Auto: CarTaxiFront,
};

const locations = [
    {
      group: 'Chennai',
      localities: [
        { value: 'adyar', label: 'Adyar' },
        { value: 'anna nagar', label: 'Anna Nagar' },
        { value: 'central station', label: 'Chennai Central' },
        { value: 'guindy', label: 'Guindy' },
        { value: 'omr-it-corridor', label: 'OMR IT Corridor' },
        { value: 't-nagar', label: 'T. Nagar' },
        { value: 'velachery', label: 'Velachery' },
        { value: 'mylapore', label: 'Mylapore' },
        { value: 'tambaram', label: 'Tambaram' },
      ]
    },
    {
      group: 'Bangalore',
      localities: [
        { value: 'indiranagar', label: 'Indiranagar' },
        { value: 'koramangala', label: 'Koramangala' },
        { value: 'mg-road', label: 'MG Road' },
        { value: 'whitefield', label: 'Whitefield' },
        { value: 'hsr-layout', label: 'HSR Layout' },
        { value: 'electronic-city', label: 'Electronic City' },
        { value: 'jayanagar', label: 'Jayanagar' },
        { value: 'hebbal', label: 'Hebbal' },
      ]
    },
    {
      group: 'Delhi NCR',
      localities: [
        { value: 'connaught-place', label: 'Connaught Place' },
        { value: 'hauz-khas', label: 'Hauz Khas' },
        { value: 'cyber-city', label: 'Cyber City' },
        { value: 'noida-sector-18', label: 'Noida Sector 18' },
        { value: 'dwarka', label: 'Dwarka' },
        { value: 'gurgaon-sector-29', label: 'Gurgaon Sector 29' },
      ]
    },
    {
      group: 'Mumbai',
      localities: [
        { value: 'bandra', label: 'Bandra' },
        { value: 'andheri', label: 'Andheri' },
        { value: 'colaba', label: 'Colaba' },
        { value: 'juhu', label: 'Juhu' },
        { value: 'powai', label: 'Powai' },
        { value: 'worli', label: 'Worli' },
      ]
    },
    {
      group: 'Hyderabad',
      localities: [
        { value: 'hitech-city', label: 'HITEC City' },
        { value: 'banjara-hills', label: 'Banjara Hills' },
        { value: 'jubilee-hills', label: 'Jubilee Hills' },
        { value: 'gachibowli', label: 'Gachibowli' },
        { value: 'charminar', label: 'Charminar' },
      ]
    },
    {
      group: 'Pune',
      localities: [
        { value: 'koregaon-park', label: 'Koregaon Park' },
        { value: 'viman-nagar', label: 'Viman Nagar' },
        { value: 'hinjewadi', label: 'Hinjewadi' },
        { value: 'magarpatta', label: 'Magarpatta' },
        { value: 'kothrud', label: 'Kothrud' },
      ]
    }
];

const getPriceValue = (price: string) => {
    const priceString = price.replace('₹', '').split('-')[0].trim();
    return parseInt(priceString, 10);
};

export default function RidesPage() {
    const [pickup, setPickup] = useState('');
    const [dropoff, setDropoff] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const [rideResults, setRideResults] = useState<RideEstimate[] | null>(null);
    const { toast } = useToast();

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!pickup || !dropoff) return;

        setIsSearching(true);
        setRideResults(null);
        
        const { results, error } = await getRideEstimatesAction(getLabelFromValue(pickup), getLabelFromValue(dropoff));

        if (error) {
            toast({ title: "Search Error", description: error, variant: "destructive" });
        } else {
            setRideResults([...results].sort((a, b) => getPriceValue(a.price) - getPriceValue(b.price)));
        }
        setIsSearching(false);
    };

    const getLabelFromValue = (val: string) => {
        for (const group of locations) {
            const found = group.localities.find(l => l.value === val);
            if (found) return found.label;
        }
        return val;
    };

    const groupedRides = useMemo(() => {
        if (!rideResults) return null;
        return rideResults.reduce((acc, ride) => {
            const type = ride.type || 'Other';
            if (!acc[type]) acc[type] = [];
            acc[type].push(ride);
            return acc;
        }, {} as Record<string, RideEstimate[]>);
    }, [rideResults]);
    
    const groupOrder = ['Bike', 'Auto', 'Car'];

  return (
    <div className="container mx-auto max-w-7xl px-4 py-12 md:py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <header className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 text-primary font-black text-xs mb-6 uppercase tracking-widest border border-primary/20 backdrop-blur-md">
             <Navigation className="h-4 w-4" /> Mobility Intelligence
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Rides & Transit
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground font-medium">
            Real-time price comparison across Ola, Uber, and Rapido in major Indian metros.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-8">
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
                                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Pickup Location</label>
                                        <Combobox options={locations} value={pickup} onChange={setPickup} placeholder="Select origin..." noResultsText="City or area not found. Select from the list." />
                                    </div>
                                </div>

                                <div className="flex items-start gap-5">
                                    <div className="p-3 bg-accent text-white rounded-xl shadow-xl">
                                        <Navigation className="h-5 w-5" />
                                    </div>
                                    <div className="flex-1 space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Drop-off Destination</label>
                                        <Combobox options={locations} value={dropoff} onChange={setDropoff} placeholder="Where to?" noResultsText="City or area not found. Select from the list." />
                                    </div>
                                </div>
                            </div>

                            <Button 
                              type="submit" 
                              size="lg" 
                              className="w-full h-16 rounded-2xl font-black text-lg shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98]" 
                              disabled={isSearching || !pickup || !dropoff || pickup === dropoff}
                            >
                                {isSearching ? <Loader2 className="h-6 w-6 animate-spin" /> : 'Compare Cab Prices'}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>

            <div className="lg:col-span-8 space-y-10">
                {(pickup && dropoff && !isSearching) && (
                    <div className="h-[400px] w-full rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl ring-1 ring-white/10">
                        <RideMap 
                            origin={getLabelFromValue(pickup)} 
                            destination={getLabelFromValue(dropoff)}
                        />
                    </div>
                )}

                <AnimatePresence mode="wait">
                    {isSearching ? (
                        <div className="flex flex-col items-center justify-center py-32 gap-8 liquid-glass rounded-[3rem]">
                            <Loader2 className="h-12 w-12 animate-spin text-primary/40" />
                            <p className="text-sm font-black text-muted-foreground animate-pulse tracking-widest uppercase">Fetching Live Estimates...</p>
                        </div>
                    ) : groupedRides && (
                         <div className="space-y-10">
                            {groupOrder.map((groupName) => {
                                const rides = groupedRides[groupName];
                                if (!rides || rides.length === 0) return null;
                                const TitleIcon = RIDE_ICONS[groupName] || Car;

                                return (
                                    <div key={groupName} className="space-y-4">
                                        <div className="flex items-center gap-3 ml-4">
                                            <div className="p-2 bg-primary/10 rounded-lg">
                                                <TitleIcon className="h-4 w-4 text-primary" />
                                            </div>
                                            <h3 className="text-xs font-black tracking-widest uppercase text-foreground">{groupName} Options</h3>
                                        </div>

                                        <div className="grid gap-3">
                                          {rides.map((ride, idx) => {
                                              const RideIcon = RIDE_ICONS[ride.type] || Car;
                                              return (
                                                  <motion.div key={idx} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.05 }}>
                                                    <Card className="group relative overflow-hidden rounded-[1.2rem] liquid-glass hover:bg-card/60 transition-all cursor-pointer shadow-xl border border-white/5 ring-1 ring-white/5">
                                                        <CardContent className="p-5 flex flex-col sm:flex-row justify-between items-center gap-6">
                                                            <div className="flex items-center gap-5">
                                                              <div className="p-3 rounded-xl bg-primary/10 text-primary border border-white/10 group-hover:bg-primary group-hover:text-white transition-all shadow-md">
                                                                 <RideIcon className="h-5 w-5"/>
                                                              </div>
                                                              <div>
                                                                  <div className="flex items-center gap-3">
                                                                      <p className="font-black text-base tracking-tight uppercase">{ride.name}</p>
                                                                      <span className="text-[8px] font-black px-2 py-0.5 rounded-full bg-foreground/10 text-muted-foreground uppercase border border-foreground/10 tracking-widest">{ride.provider}</span>
                                                                  </div>
                                                                  <p className="text-[10px] text-muted-foreground font-bold mt-0.5 uppercase tracking-widest">ETA: <span className="text-primary">{ride.eta}</span></p>
                                                              </div>
                                                            </div>
                                                            <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                                                              <div className="text-right">
                                                                 <p className="text-xl font-black text-primary tracking-tighter">{ride.price}</p>
                                                                 <p className="text-[8px] font-black text-muted-foreground uppercase tracking-widest">Est. Fare</p>
                                                              </div>
                                                              <Button className="rounded-xl font-black px-8 h-10 shadow-xl hover:scale-105 transition-all text-[10px] uppercase tracking-widest">Book</Button>
                                                            </div>
                                                        </CardContent>
                                                    </Card>
                                                  </motion.div>
                                              );
                                          })}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
      </motion.div>
    </div>
  );
}
