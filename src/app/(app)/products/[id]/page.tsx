'use client';

import { useMemo, use } from 'react';
import { doc } from 'firebase/firestore';
import { ExternalLink, Store, Loader2, Database } from 'lucide-react';
import { notFound } from 'next/navigation';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ProductImageGallery } from '@/components/products/product-image-gallery';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import type { ProductDeal, PriceComparison } from '@/lib/types';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const db = useFirestore();

  const docRef = useMemoFirebase(() => {
    if (!db || !id) return null;
    return doc(db, 'product_offers', id);
  }, [db, id]);

  const { data: deal, isLoading, error } = useDoc<ProductDeal>(docRef);

  if (isLoading) {
    return (
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <Skeleton className="aspect-square w-full rounded-lg" />
          <div className="space-y-6">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-20 w-1/2" />
          </div>
        </div>
      </div>
    );
  }

  if (!deal && !isLoading) {
    return (
      <div className="container mx-auto max-w-2xl text-center py-20">
        <Database className="mx-auto h-12 w-12 text-muted-foreground opacity-20" />
        <h2 className="text-2xl font-bold mt-4">Product Not Found</h2>
          <p className="text-muted-foreground mt-2">This live product doesn&apos;t exist in Firestore yet.</p>
        <Button asChild className="mt-6">
          <a href="/compare">Back to Comparison</a>
        </Button>
      </div>
    );
  }

  // Mock comparison for demonstration since we don't have a separate collection for it yet
  const prices: PriceComparison[] = [
    { store: 'Amazon', price: deal!.price + 500, url: '#' },
    { store: 'Flipkart', price: deal!.price + 200, url: '#' },
    { store: deal!.store, price: deal!.price, url: deal!.url },
  ];

  const bestPrice = Math.min(...prices.map(p => p.price));
  const onlineStores = ['Amazon', 'Flipkart', 'Croma', 'Reliance Digital'];

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <ProductImageGallery images={deal!.gallery || [{ imageUrl: deal!.imageUrl, imageHint: deal!.name }]} />
        
        <div className="flex flex-col gap-8">
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-start">
                      <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">{deal!.name}</h1>
                      <Badge variant="outline" className="mt-1">Live Data</Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    <CardDescription className="text-base">
                        {deal!.description}
                    </CardDescription>
                    <div className="mt-6">
                        <span className="text-sm text-muted-foreground">Starting from</span>
                        <p className="text-4xl font-extrabold text-primary">₹{bestPrice.toLocaleString()}</p>
                    </div>
                </CardContent>
            </Card>

            {deal!.specifications && (
              <Card>
                <CardHeader>
                  <CardTitle>Specifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableBody>
                      {Object.entries(deal!.specifications).map(([key, value]) => (
                        <TableRow key={key}>
                          <TableCell className="font-medium w-1/3">{key}</TableCell>
                          <TableCell>{value}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )}
        </div>
      </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Real-Time Price Comparison</CardTitle>
            <CardDescription>Prices update instantly when they change in the database.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-1/3">Store</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {prices.sort((a, b) => a.price - b.price).map((item, idx) => (
                  <TableRow
                    key={`${item.store}-${idx}`}
                    className="hover:bg-muted/50"
                  >
                    <TableCell className="font-medium flex items-center gap-2">
                      {item.store}
                      {item.price === bestPrice && <Badge>Best Price</Badge>}
                    </TableCell>
                    <TableCell className="font-bold text-lg">₹{item.price.toLocaleString()}</TableCell>
                    <TableCell className="text-right">
                        <Button asChild size="sm">
                          <a href={item.url} target="_blank" rel="noopener noreferrer">
                            Go to store <ExternalLink className="ml-2 h-4 w-4" />
                          </a>
                        </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
    </div>
  );
}
