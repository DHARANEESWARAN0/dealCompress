'use client';

import Link from 'next/link';
import { collection, limit, query } from 'firebase/firestore';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';
import { DealCard } from './deal-card';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import type { ProductDeal } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export function TrendingDealsCarousel() {
  const db = useFirestore();

  const trendingQuery = useMemoFirebase(() => {
    if (!db) return null;
    // Fetch the first 10 products from Firestore to show as trending
    return query(collection(db, 'product_offers'), limit(10));
  }, [db]);

  const { data: deals, isLoading } = useCollection<ProductDeal>(trendingQuery);

  if (isLoading) {
    return (
      <div className="flex gap-4 overflow-hidden py-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="min-w-[280px] basis-full md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
            <Skeleton className="h-[400px] w-full rounded-xl" />
          </div>
        ))}
      </div>
    );
  }

  if (!deals || deals.length === 0) {
    return (
      <div className="text-center py-12 px-4 border-2 border-dashed rounded-xl border-primary/20 bg-primary/5">
        <p className="text-muted-foreground font-medium">No deals available in the database yet.</p>
        <p className="text-sm text-muted-foreground/80 mt-2">
          Head to the <Link href="/compare" className="text-primary hover:underline font-bold">Products</Link> page to seed some live data!
        </p>
      </div>
    );
  }

  return (
    <Carousel
      opts={{
        align: 'start',
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent>
        {deals.map((deal) => (
          <CarouselItem key={deal.id} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
            <div className="p-1 h-full">
              <Link href={`/products/${deal.id}`} className="block h-full group">
                <DealCard deal={deal} />
              </Link>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden sm:flex" />
      <CarouselNext className="hidden sm:flex" />
    </Carousel>
  );
}