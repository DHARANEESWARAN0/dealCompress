'use client';

import Image from 'next/image';

import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { ProductDeal } from '@/lib/types';

interface DealCardProps {
  deal: ProductDeal;
}

export function DealCard({ deal }: DealCardProps) {
  return (
    <Card className="flex h-full flex-col overflow-hidden liquid-glass transition-all duration-300 group-hover:shadow-2xl group-hover:-translate-y-1.5 group-hover:bg-card/60 border border-white/10">
      <CardHeader className="relative p-0">
        <div className="block aspect-[4/3] w-full overflow-hidden">
          <Image
            src={deal.imageUrl}
            alt={deal.name}
            width={400}
            height={300}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            style={{ width: '100%', height: 'auto' }}
            data-ai-hint={deal.imageHint}
          />
        </div>
        {deal.isBestDeal && (
          <Badge
            variant="default"
            className="absolute right-3 top-3 bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg font-black"
          >
            Best Deal 💰
          </Badge>
        )}
      </CardHeader>
      <CardContent className="flex-grow p-5">
        <CardTitle className="mb-2 text-lg font-black leading-tight tracking-tight">
          <span className="transition-colors group-hover:text-primary">
            {deal.name}
          </span>
        </CardTitle>
      </CardContent>
      <CardFooter className="flex items-end justify-between p-5 pt-0">
        <div>
          <CardDescription className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Best Price</CardDescription>
          <p className="text-2xl font-black text-primary tracking-tighter">
            ₹{deal.price.toLocaleString()}
          </p>
        </div>
        {deal.logoUrl && (
          <div className="relative h-8 flex items-center">
            <Image
              src={deal.logoUrl}
              alt={`${deal.store} logo`}
              width={80}
              height={32}
              className="h-8 w-auto object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all"
              style={{ width: 'auto', height: 'auto' }}
              data-ai-hint={deal.logoHint || 'store logo'}
            />
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
