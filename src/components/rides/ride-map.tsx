
'use client';

import { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { Skeleton } from '@/components/ui/skeleton';
import { Card } from '@/components/ui/card';
import { MapPin, Navigation, AlertTriangle, Settings, ExternalLink, Globe, Route, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface RideMapProps {
  origin: string;
  destination: string;
  onDistanceCalculated?: (distance: string, duration: string) => void;
}

export function RideMap({ origin, destination, onDistanceCalculated }: RideMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiErrorType, setApiErrorType] = useState<'config' | 'activation' | 'invalid' | 'referer' | null>(null);
  const [authorizedUrl, setAuthorizedUrl] = useState<string>('');
  const [routeStats, setRouteStats] = useState<{ dist: string; dur: string } | null>(null);

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  const isKeyInvalid = !apiKey || 
                       apiKey === 'YOUR_GOOGLE_MAPS_API_KEY_HERE' || 
                       apiKey.trim() === '';

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const currentOrigin = window.location.origin;
      setAuthorizedUrl(`${currentOrigin}/*`);
    }

    if (isKeyInvalid) {
      setError('Google Maps API key is missing.');
      setApiErrorType('config');
      return;
    }

    const loader = new Loader({
      apiKey: apiKey as string,
      version: 'weekly',
      libraries: ['places'],
    });

    (loader as any).load()
      .then(() => {
        setIsLoaded(true);
      })
      .catch((e: any) => {
        console.error('Google Maps Load Error:', e);
        if (e.message?.includes('RefererNotAllowedMapError')) {
          setApiErrorType('referer');
        } else {
          setError('Failed to load Google Maps.');
          setApiErrorType('invalid');
        }
      });
  }, [apiKey, isKeyInvalid]);

  useEffect(() => {
    if (!isLoaded || !mapRef.current || !origin || !destination || isKeyInvalid) return;

    const google = window.google;
    try {
      const map = new google.maps.Map(mapRef.current, {
        center: { lat: 13.0827, lng: 80.2707 },
        zoom: 12,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
        styles: [
          {
            featureType: 'poi',
            elementType: 'labels',
            stylers: [{ visibility: 'off' }],
          },
        ],
      });

      const directionsService = new google.maps.DirectionsService();
      const directionsRenderer = new google.maps.DirectionsRenderer({
        map,
        suppressMarkers: false,
        polylineOptions: {
          strokeColor: 'hsl(var(--primary))',
          strokeWeight: 6,
          strokeOpacity: 0.9,
        },
      });

      directionsService.route(
        {
          origin: `${origin}, India`,
          destination: `${destination}, India`,
          travelMode: google.maps.TravelMode.DRIVING,
        },
        (result: any, status: any) => {
          if (status === google.maps.DirectionsStatus.OK && result) {
            directionsRenderer.setDirections(result);
            const route = result.routes[0].legs[0];
            if (route.distance && route.duration) {
              setRouteStats({ dist: route.distance.text, dur: route.duration.text });
              if (onDistanceCalculated) {
                onDistanceCalculated(route.distance.text, route.duration.text);
              }
            }
          } else if (status === 'REQUEST_DENIED') {
            const msg = (result as any)?.error_message || '';
            if (msg.includes('RefererNotAllowedMapError')) {
              setApiErrorType('referer');
            } else {
              setError('Directions API not enabled.');
              setApiErrorType('activation');
            }
          } else {
            console.error('Directions Request Failed:', status);
          }
        }
      );
    } catch (e) {
      console.error('Map Initialization Error:', e);
      setError('An error occurred while initializing the map visuals.');
    }
  }, [isLoaded, origin, destination, onDistanceCalculated, isKeyInvalid]);

  if (apiErrorType === 'referer') {
    return (
      <Card className="flex h-[450px] w-full flex-col items-center justify-center gap-4 border-dashed border-2 border-destructive/50 bg-destructive/5 p-8 text-center rounded-3xl">
        <div className="p-4 bg-destructive/10 rounded-full animate-pulse">
          <Globe className="h-10 w-10 text-destructive" />
        </div>
        
        <div className="space-y-4">
          <h3 className="text-xl font-black text-foreground uppercase tracking-tight">Authorization Required</h3>
          <p className="text-sm text-muted-foreground max-w-[400px]">
            Your Google Maps API key has restricted access. You must authorize this specific site URL in your Google Cloud Console.
          </p>
          <div className="p-4 bg-white rounded-xl border-2 border-primary/20 text-[10px] font-mono break-all text-left shadow-inner">
            <span className="text-primary block mb-1 uppercase font-black text-[9px] tracking-widest">Copy this URL:</span>
            {authorizedUrl}
          </div>
          <Button asChild className="rounded-xl font-bold w-full">
            <a href="https://console.cloud.google.com/google/maps-apis/credentials" target="_blank" rel="noopener noreferrer">
              Fix in Cloud Console <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </Card>
    );
  }

  if (error || isKeyInvalid || apiErrorType) {
    return (
      <Card className="flex h-[450px] w-full flex-col items-center justify-center gap-4 border-dashed border-2 bg-muted/20 p-8 text-center rounded-3xl">
        <div className="p-4 bg-destructive/10 rounded-full">
          <AlertTriangle className="h-10 w-10 text-destructive" />
        </div>
        
        <div className="space-y-4">
          {apiErrorType === 'activation' ? (
            <>
              <h3 className="text-xl font-black text-foreground uppercase tracking-tight">Enable Directions API</h3>
              <p className="text-sm text-muted-foreground max-w-[350px]">
                The <strong>Directions API</strong> is not enabled for your project. Enable it to see live routes.
              </p>
              <Button asChild variant="default" className="mt-4 rounded-xl font-bold">
                <a href="https://console.cloud.google.com/google/maps-apis/api-list" target="_blank" rel="noopener noreferrer">
                  Enable Now <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </>
          ) : (
            <>
              <h3 className="text-xl font-black text-foreground uppercase tracking-tight">Maps Setup Needed</h3>
              <p className="text-sm text-muted-foreground max-w-[300px]">
                Please add a valid <strong>Google Maps API Key</strong> to your <code>.env</code> file.
              </p>
              <div className="flex items-center justify-center gap-2 mt-4 text-[10px] font-mono bg-background px-3 py-1 rounded border uppercase font-black">
                <Settings className="h-3 w-3" />
                NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
              </div>
            </>
          )}
        </div>
      </Card>
    );
  }

  if (!isLoaded) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-[450px] w-full rounded-3xl" />
        <div className="flex gap-4">
          <Skeleton className="h-16 flex-1 rounded-2xl" />
          <Skeleton className="h-16 flex-1 rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <Card className="relative overflow-hidden rounded-[2.5rem] border-none shadow-2xl group h-[450px]">
      <div ref={mapRef} className="h-full w-full transition-transform duration-700 group-hover:scale-[1.01]" />
      
      {/* Route Info Overlay */}
      <div className="absolute top-6 left-6 flex flex-col gap-2">
         {routeStats && (
            <div className="flex flex-col gap-2 animate-in slide-in-from-left duration-500">
               <div className="flex items-center gap-3 bg-primary text-primary-foreground px-5 py-3 rounded-2xl shadow-2xl">
                  <Route className="h-5 w-5" />
                  <span className="text-lg font-black tracking-tight">{routeStats.dist}</span>
               </div>
               <div className="flex items-center gap-3 bg-white text-foreground px-5 py-3 rounded-2xl shadow-2xl border">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="text-lg font-black tracking-tight">{routeStats.dur}</span>
               </div>
            </div>
         )}
      </div>

      <div className="absolute bottom-6 left-6 right-6 flex gap-3">
         <div className="flex-1 flex items-center gap-3 bg-white/95 backdrop-blur-md px-5 py-4 rounded-2xl border shadow-2xl overflow-hidden group/loc">
            <div className="p-2 bg-primary/10 rounded-xl group-hover/loc:bg-primary group-hover/loc:text-white transition-colors">
              <MapPin className="h-5 w-5 text-primary group-hover/loc:text-inherit shrink-0" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[9px] text-muted-foreground uppercase font-black tracking-widest mb-0.5">Pickup</span>
              <span className="text-sm font-black truncate uppercase tracking-tight">{origin}</span>
            </div>
         </div>
         <div className="flex-1 flex items-center gap-3 bg-white/95 backdrop-blur-md px-5 py-4 rounded-2xl border shadow-2xl overflow-hidden group/loc">
            <div className="p-2 bg-accent/10 rounded-xl group-hover/loc:bg-accent group-hover/loc:text-white transition-colors">
              <Navigation className="h-5 w-5 text-accent group-hover/loc:text-inherit shrink-0" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[9px] text-muted-foreground uppercase font-black tracking-widest mb-0.5">Destination</span>
              <span className="text-sm font-black truncate uppercase tracking-tight">{destination}</span>
            </div>
         </div>
      </div>
    </Card>
  );
}
