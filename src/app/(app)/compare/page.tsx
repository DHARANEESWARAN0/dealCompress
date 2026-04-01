'use client';

import { useState, Suspense, useEffect, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, Loader2, Database, RefreshCw, AlertCircle, Info, Zap } from 'lucide-react';
import Link from 'next/link';
import { collection, doc, setDoc } from 'firebase/firestore';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { DealCard } from '@/components/deals/deal-card';
import { trendingDeals } from '@/lib/mock-data';
import type { ProductDeal } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { useFirestore, useCollection, useMemoFirebase, errorEmitter, FirestorePermissionError } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import { searchAffiliateProductsAction } from './actions';

function ComparePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const { toast } = useToast();
  const { user } = useAuth();
  const db = useFirestore();
  
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [apiResults, setApiResults] = useState<ProductDeal[]>([]);
  const [aiSummary, setAiSummary] = useState('');
  const [isSeeding, setIsSeeding] = useState(false);
  const [isSearchingApi, setIsSearchingApi] = useState(false);

  // Sync local state when URL changes
  useEffect(() => {
    setSearchQuery(initialQuery);
    if (initialQuery) {
      performApiSearch(initialQuery);
    }
  }, [initialQuery]);

  const performApiSearch = async (query: string) => {
    setIsSearchingApi(true);
    const { results, summary } = await searchAffiliateProductsAction(query);
    setApiResults(results);
    setAiSummary(summary);
    setIsSearchingApi(false);
  };

  const productsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, 'product_offers');
  }, [db]);

  const { data: firestoreProducts, isLoading: isDbLoading } = useCollection<ProductDeal>(productsQuery);

  // Filter Firestore results
  const filteredDbResults = useMemo(() => {
    if (!firestoreProducts) return [];
    if (!initialQuery) return firestoreProducts;
    
    const q = initialQuery.toLowerCase();
    return firestoreProducts.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.description.toLowerCase().includes(q) ||
      p.store.toLowerCase().includes(q)
    );
  }, [firestoreProducts, initialQuery]);

  // Combined Results
  const allResults = useMemo(() => {
    const combined = [...filteredDbResults, ...apiResults];
    // Simple sort by price
    return combined.sort((a, b) => a.price - b.price);
  }, [filteredDbResults, apiResults]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/compare?q=${encodeURIComponent(searchQuery)}`);
  };

  const seedMockData = async () => {
    if (!db) return;
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to seed live data.",
        variant: "destructive"
      });
      router.push('/login');
      return;
    }
    
    setIsSeeding(true);
    try {
      const promises = trendingDeals.map(async (deal) => {
        const docRef = doc(db, 'product_offers', deal.id);
        const data = {
          ...deal,
          lastUpdatedAt: new Date().toISOString(),
          currency: 'INR',
          availabilityStatus: 'In Stock'
        };
        
        return setDoc(docRef, data, { merge: true })
          .catch(async (error) => {
            const permissionError = new FirestorePermissionError({
              path: docRef.path,
              operation: 'write',
              requestResourceData: data,
            });
            errorEmitter.emit('permission-error', permissionError);
            throw error;
          });
      });

      await Promise.all(promises);
      toast({
        title: "Database Seeded!",
        description: `Successfully uploaded ${trendingDeals.length} products to your collection.`,
      });
    } catch (error) {
      console.error("Seeding failed:", error);
    } finally {
      setIsSeeding(false);
    }
  };

  const SearchResults = () => {
    const isLoading = isDbLoading || (isSearchingApi && apiResults.length === 0);

    if (isLoading) {
      return (
         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-3">
                <Skeleton className="h-48 w-full rounded-2xl" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
        </div>
      );
    }
    
    if (allResults.length === 0 && !initialQuery) {
      return (
        <div className="text-center py-24 flex flex-col items-center border-2 border-dashed rounded-3xl border-primary/20 bg-primary/5">
          <Database className="h-16 w-16 text-primary/40 mb-4" />
          <h3 className="text-2xl font-bold tracking-tight">Your Search is Empty</h3>
          <p className="text-muted-foreground mt-3 max-w-sm text-balance">
            Start searching for products across Amazon, Flipkart, and your own live collection.
          </p>
          <Button onClick={seedMockData} disabled={isSeeding} size="lg" className="mt-8 rounded-full px-8">
            {isSeeding ? <RefreshCw className="mr-2 h-5 w-5 animate-spin" /> : <Database className="mr-2 h-5 w-5" />}
            Seed Mock Data to Firestore
          </Button>
        </div>
      );
    }

    if (allResults.length === 0 && initialQuery) {
      return (
        <div className="text-center py-24 border-2 border-dashed rounded-3xl border-muted/50 bg-muted/5">
          <AlertCircle className="mx-auto h-16 w-16 text-muted-foreground opacity-30" />
          <h3 className="mt-4 text-2xl font-bold tracking-tight">No results for “{initialQuery}”</h3>
          <p className="text-muted-foreground mt-3 text-balance">
            We couldn&apos;t find matches on our APIs or Firestore. Try a simpler term.
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-8">
        {aiSummary && (
          <Card className="border-0 bg-primary/10 shadow-none rounded-2xl">
            <CardContent className="flex items-center gap-4 p-4">
              <Zap className="h-6 w-6 text-primary fill-primary animate-pulse" />
              <p className="text-sm font-medium text-primary">
                <span className="font-bold">AI Advisor:</span> {aiSummary}
              </p>
            </CardContent>
          </Card>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground bg-card/50 px-4 py-2 rounded-full border border-border shadow-sm">
            <Info className="h-4 w-4 text-primary" />
            Showing {allResults.length} real-time results
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {allResults.map((deal) => (
            <Link key={deal.id} href={deal.source === 'api' ? deal.url : `/products/${deal.id}`} target={deal.source === 'api' ? '_blank' : '_self'} className="block h-full group">
              <DealCard deal={deal} />
            </Link>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="container mx-auto max-w-7xl px-4 py-12 md:py-20">
      <header className="text-center mb-16">
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Multi-Platform Search
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-xl text-muted-foreground">
          Real-time comparison across Amazon, Flipkart, and your own custom database.
        </p>
      </header>

      <Card className="mx-auto mb-16 max-w-3xl shadow-2xl rounded-3xl border-0 bg-card/40 backdrop-blur-md">
        <CardContent className="p-4">
          <form onSubmit={handleSearchSubmit} className="flex w-full items-center space-x-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for anything (iPhone, Sony, MacBook...)"
                className="w-full h-14 rounded-2xl bg-background/80 pl-12 text-lg border-0 shadow-inner focus-visible:ring-primary/20"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button type="submit" size="lg" className="h-14 px-8 rounded-2xl font-bold shadow-lg" disabled={isDbLoading || isSearchingApi}>
              {(isDbLoading || isSearchingApi) ? (
                <Loader2 className="h-6 w-6 animate-spin" />
              ): (
                <>
                  <span className="hidden sm:inline">Search Now</span>
                  <Search className="h-6 w-6 sm:hidden" />
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
      
      <SearchResults />
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense fallback={<div className="container mx-auto p-24 text-center">
      <Loader2 className="h-12 w-12 animate-spin mx-auto text-primary opacity-20" />
      <p className="mt-4 text-muted-foreground font-medium">Initializing search engine...</p>
    </div>}>
      <ComparePageContent />
    </Suspense>
  );
}